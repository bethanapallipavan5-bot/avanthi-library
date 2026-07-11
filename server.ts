import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { dbInstance } from './src/server/db';
import { GoogleGenAI } from '@google/genai';
import { Book, User, Issue, Reservation, Fine, Notification } from './src/types';

// Initialize Express
const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini API to prevent crashes on startup if key is missing
let ai: GoogleGenAI | null = null;
const initGemini = () => {
  if (ai) return ai;
  const apiKey = process.env.GEMINI_API_KEY;
  if (apiKey && apiKey !== 'MY_GEMINI_API_KEY' && apiKey !== '') {
    try {
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
      console.log("Gemini API Client initialized successfully.");
      return ai;
    } catch (e) {
      console.error("Failed to initialize Gemini Client:", e);
    }
  }
  return null;
};

// API ROUTES

// Auth Endpoint: Login
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  const db = dbInstance.get();
  
  const cleanUsername = (username || '').trim().toLowerCase();
  
  // Find user by username or email (robust check)
  const user = db.users.find(u => 
    (u.username && u.username.toLowerCase() === cleanUsername) ||
    (u.email && u.email.toLowerCase() === cleanUsername)
  );
  
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials. User not found." });
  }

  // Check stored custom password
  if (user.password && password === user.password) {
    dbInstance.logActivity(user.id, "User Login", `${user.fullName} logged in successfully`);
    return res.json({ user, token: `mock-token-${user.id}` });
  }

  // Simple hardcoded password matching for demo ease
  if (password === 'admin123' && user.role === 'admin') {
    dbInstance.logActivity(user.id, "User Login", `Admin ${user.fullName} logged in successfully`);
    return res.json({ user, token: `mock-token-${user.id}` });
  } else if (password === 'lib123' && user.role === 'librarian') {
    dbInstance.logActivity(user.id, "User Login", `Librarian ${user.fullName} logged in successfully`);
    return res.json({ user, token: `mock-token-${user.id}` });
  } else if (password === 'student123' && user.role === 'student') {
    dbInstance.logActivity(user.id, "User Login", `Student ${user.fullName} logged in successfully`);
    return res.json({ user, token: `mock-token-${user.id}` });
  } else if (password === 'password' || password === 'student123') {
    // Graceful default for newly registered students
    dbInstance.logActivity(user.id, "User Login", `${user.fullName} logged in successfully`);
    return res.json({ user, token: `mock-token-${user.id}` });
  }

  return res.status(401).json({ message: "Invalid password for this account." });
});

// Auth Endpoint: Register Student
app.post('/api/auth/register', (req, res) => {
  const { username, email, fullName, rollNumber, department, phone, year, password } = req.body;
  const db = dbInstance.get();

  const cleanUsername = (username || '').trim().toLowerCase();
  const cleanEmail = (email || '').trim().toLowerCase();

  if (!cleanUsername || !cleanEmail || !fullName || !password) {
    return res.status(400).json({ message: "Username, email, password and full name are required." });
  }

  if (password.length < 6) {
    return res.status(400).json({ message: "Password must be at least 6 characters long." });
  }

  if (db.users.some(u => 
    (u.username && u.username.toLowerCase() === cleanUsername) || 
    (u.email && u.email.toLowerCase() === cleanEmail)
  )) {
    return res.status(400).json({ message: "Username or Email already exists." });
  }

  // Robust student ID calculation using max id number
  const maxIdNum = db.users.reduce((max, u) => {
    const num = parseInt(u.id.substring(1));
    return isNaN(num) ? max : Math.max(max, num);
  }, 0);
  const newStudentId = "U" + String(maxIdNum + 1).padStart(3, '0');
  
  const libId = "LIB-2026-" + Math.floor(1000 + Math.random() * 9000);
  const regNo = "REG-2024-" + Math.floor(10000 + Math.random() * 90000);

  const newStudent: User = {
    id: newStudentId,
    username: (username || '').trim(),
    email: (email || '').trim(),
    password: password,
    role: "student",
    fullName: (fullName || '').trim(),
    rollNumber: (rollNumber || '').trim() || `2401CS${Math.floor(10 + Math.random() * 80)}`,
    registrationNumber: regNo,
    libraryId: libId,
    gender: "Male",
    dob: "2005-01-01",
    department: (department || '').trim() || "Computer Science",
    year: (year || "1st Year").trim(),
    semester: (year ? `${year} Year` : "1st Semester"),
    section: "A",
    phone: (phone || '').trim() || "+91-9999999999",
    membershipStatus: "active",
    membershipExpiry: "2028-06-30",
    profilePhoto: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300",
    qrCode: libId,
    barcode: libId.replace(/-/g, '')
  };

  db.users.push(newStudent);
  dbInstance.save();
  dbInstance.logActivity(newStudentId, "Account Registered", `Student registered with library ID: ${libId}`);
  dbInstance.addNotification(newStudentId, "system", "Welcome to the Student Library Portal", `Your library card ${libId} is now active.`);

  res.json({ success: true, user: newStudent });
});

// Library Statistics
app.get('/api/stats', (req, res) => {
  res.json(dbInstance.getStats());
});

// Get Books (with search, category, and isHighDemand query filters)
app.get('/api/books', (req, res) => {
  const { search, category, available, highDemand } = req.query;
  const db = dbInstance.get();
  let results = [...db.books];

  if (search) {
    const s = String(search).toLowerCase();
    results = results.filter(b => 
      b.title.toLowerCase().includes(s) || 
      b.author.toLowerCase().includes(s) || 
      b.isbn.includes(s) ||
      (b.bookNumber && b.bookNumber.toLowerCase().includes(s)) ||
      (b.category && b.category.toLowerCase().includes(s)) ||
      (b.subtitle && b.subtitle.toLowerCase().includes(s)) ||
      (b.keywords && b.keywords.some(k => k.toLowerCase().includes(s)))
    );
  }

  if (category && category !== 'All') {
    results = results.filter(b => b.category === category);
  }

  if (available === 'true') {
    results = results.filter(b => b.availableCopies > 0);
  }

  if (highDemand === 'true') {
    results = results.filter(b => b.isHighDemand);
  }

  res.json(results);
});

// Get Single Book by ID with Reviews
app.get('/api/books/:id', (req, res) => {
  const db = dbInstance.get();
  const book = db.books.find(b => b.id === req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });

  const reviews = db.reviews.filter(r => r.bookId === book.id);
  res.json({ ...book, reviews });
});

// Add Book
app.post('/api/books/add', (req, res) => {
  const bookData: Partial<Book> & { loggedInUserId: string } = req.body;
  const db = dbInstance.get();

  const maxBkNum = db.books.reduce((max, b) => {
    if (!b.bookNumber) return max;
    const parts = b.bookNumber.split('-');
    const lastPart = parseInt(parts[parts.length - 1]);
    return isNaN(lastPart) ? max : Math.max(max, lastPart);
  }, 0);
  const nextBkNum = String(maxBkNum + 1).padStart(4, '0');
  const bookNumber = `BK-2026-${nextBkNum}`;

  const newId = "B" + String(db.books.length + 1).padStart(3, '0');
  const newBook: Book = {
    id: newId,
    bookNumber: bookNumber,
    title: bookData.title || "Untitled Book",
    subtitle: bookData.subtitle || "",
    author: bookData.author || "Unknown",
    publisher: bookData.publisher || "Unknown",
    edition: bookData.edition || "1st",
    isbn: bookData.isbn || Math.floor(Math.random() * 10000000000000).toString(),
    language: bookData.language || "English",
    category: bookData.category || "General",
    subject: bookData.subject || "General",
    shelf: bookData.shelf || "GEN-01",
    rack: bookData.rack || "R-01",
    floor: bookData.floor || "1st Floor",
    year: Number(bookData.year) || new Date().getFullYear(),
    pages: Number(bookData.pages) || 200,
    price: Number(bookData.price) || 500,
    condition: bookData.condition || "New",
    description: bookData.description || "No description provided.",
    keywords: bookData.keywords || [],
    availableCopies: Number(bookData.totalCopies) || 3,
    totalCopies: Number(bookData.totalCopies) || 3,
    reservedCopies: 0,
    borrowCount: 0,
    rating: 5.0,
    reviewsCount: 0,
    coverImage: bookData.coverImage || "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600",
    qrCode: `ISBN-${bookData.isbn || 'MOCK'}`,
    barcode: bookData.isbn || 'MOCK',
    isHighDemand: !!bookData.isHighDemand,
    status: (Number(bookData.totalCopies) || 3) > 0 ? "Available" : "Borrowed"
  };

  db.books.push(newBook);
  dbInstance.save();

  dbInstance.logActivity(bookData.loggedInUserId || "U001", "Book Added", `Added new book '${newBook.title}'`);
  res.json({ success: true, book: newBook });
});

// CSV Import of Books
app.post('/api/books/import-csv', (req, res) => {
  const { csvText, loggedInUserId } = req.body;
  const db = dbInstance.get();
  
  if (!csvText) return res.status(400).json({ message: "No CSV data provided" });

  try {
    const lines = csvText.trim().split('\n');
    if (lines.length <= 1) return res.status(400).json({ message: "Empty or invalid CSV file." });

    const headers = lines[0].split(',');
    let count = 0;

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',');
      if (cols.length < 3) continue;

      const title = cols[0]?.trim();
      const author = cols[1]?.trim();
      const isbn = cols[2]?.trim();
      const category = cols[3]?.trim() || "General";
      const totalCopies = Number(cols[4]?.trim()) || 2;

      if (title && author && isbn) {
        const newId = "B" + String(db.books.length + 1).padStart(3, '0');
        const newBook: Book = {
          id: newId,
          bookNumber: "ACC-" + newId,
          title,
          author,
          isbn,
          publisher: "Imported Edition",
          category,
          year: 2024,
          description: `Auto-imported book: ${title}`,
          availableCopies: totalCopies,
          totalCopies: totalCopies,
          reservedCopies: 0,
          borrowCount: 0,
          rating: 4.5,
          reviewsCount: 0,
          coverImage: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600",
          qrCode: `ISBN-${isbn}`,
          barcode: isbn
        };
        db.books.push(newBook);
        count++;
      }
    }

    dbInstance.save();
    dbInstance.logActivity(loggedInUserId || "U001", "Books Imported", `Imported ${count} books via CSV upload`);
    res.json({ success: true, count });
  } catch (err: any) {
    res.status(500).json({ message: "Failed to parse CSV: " + err.message });
  }
});

// Add Review
app.post('/api/books/:id/review', (req, res) => {
  const { rating, comment, username } = req.body;
  const db = dbInstance.get();

  const bookIndex = db.books.findIndex(b => b.id === req.params.id);
  if (bookIndex === -1) return res.status(404).json({ message: "Book not found" });

  const newReview = {
    id: "REV" + Math.floor(Math.random() * 1000000),
    bookId: req.params.id,
    username: username || "Anonymous Student",
    rating: Number(rating) || 5,
    comment: comment || "",
    likes: 0,
    date: new Date().toISOString().split('T')[0]
  };

  db.reviews.push(newReview);
  
  // Recalculate book average rating
  const bookReviews = db.reviews.filter(r => r.bookId === req.params.id);
  const avg = bookReviews.reduce((sum, r) => sum + r.rating, 0) / bookReviews.length;
  db.books[bookIndex].rating = Number(avg.toFixed(1));
  db.books[bookIndex].reviewsCount = bookReviews.length;

  dbInstance.save();
  res.json({ success: true, review: newReview });
});

// Get Issues
app.get('/api/issues', (req, res) => {
  const { studentId } = req.query;
  const db = dbInstance.get();
  
  if (studentId) {
    return res.json(db.issues.filter(i => i.studentId === studentId));
  }
  res.json(db.issues);
});

// Issue Book
app.post('/api/issues/create', (req, res) => {
  const { bookId, studentRoll, issuedBy } = req.body;
  const db = dbInstance.get();

  // Find book
  const book = db.books.find(b => b.id === bookId || b.isbn === bookId);
  // Find student by roll number or library ID
  const student = db.users.find(u => u.rollNumber === studentRoll || u.libraryId === studentRoll);

  if (!book) return res.status(404).json({ message: "Book not found." });
  if (!student) return res.status(404).json({ message: "Student record not found." });

  // Checks
  if (book.availableCopies <= 0) {
    return res.status(400).json({ message: "No copies of this book are currently available." });
  }

  // Check how many books the student has active (issued or overdue)
  const activeIssues = db.issues.filter(i => i.studentId === student.id && (i.status === 'issued' || i.status === 'overdue'));
  if (activeIssues.length >= db.settings.maxBooksPerStudent) {
    return res.status(400).json({ message: `Student has reached the maximum borrowing limit of ${db.settings.maxBooksPerStudent} books.` });
  }

  const issueDateStr = new Date().toISOString().split('T')[0];
  const dueDate = new Date();
  dueDate.setDate(dueDate.getDate() + db.settings.loanDurationDays);
  const dueDateStr = dueDate.toISOString().split('T')[0];

  const newIssueId = "I" + String(db.issues.length + 1).padStart(3, '0');
  const newIssue: Issue = {
    id: newIssueId,
    bookId: book.id,
    bookTitle: book.title,
    studentId: student.id,
    studentName: student.fullName,
    issueDate: issueDateStr,
    dueDate: dueDateStr,
    issuedBy: issuedBy || "Savitri Devi",
    status: "issued",
    fineAmount: 0,
    finePaid: false,
    renewalCount: 0
  };

  // Decrement copies
  book.availableCopies -= 1;
  book.borrowCount += 1;

  db.issues.push(newIssue);
  dbInstance.save();

  dbInstance.logActivity(student.id, "Book Borrowed", `Borrowed book '${book.title}' (Issue ID: ${newIssueId})`);
  dbInstance.addNotification(student.id, "system", "Book Issued", `You have successfully borrowed '${book.title}'. Due date: ${dueDateStr}`);

  res.json({ success: true, issue: newIssue });
});

// Return Book
app.post('/api/issues/:id/return', (req, res) => {
  const { condition, remarks, loggedInUserId } = req.body;
  const db = dbInstance.get();

  const issue = db.issues.find(i => i.id === req.params.id);
  if (!issue) return res.status(404).json({ message: "Issue record not found" });
  if (issue.status === 'returned') return res.status(400).json({ message: "Book already returned" });

  const book = db.books.find(b => b.id === issue.bookId);

  const todayStr = new Date().toISOString().split('T')[0];
  issue.returnedDate = todayStr;
  issue.status = "returned";
  issue.conditionOnReturn = condition || "Good";
  issue.remarks = remarks || "";

  // Increment copy back
  if (book) {
    book.availableCopies = Math.min(book.totalCopies, book.availableCopies + 1);
  }

  // Finalize fine
  if (issue.fineAmount > 0) {
    // Keep it in pending fines unless immediately marked paid
    const existingFine = db.fines.find(f => f.issueId === issue.id);
    if (!existingFine) {
      db.fines.push({
        id: "F" + Math.floor(Math.random() * 10000),
        issueId: issue.id,
        bookTitle: issue.bookTitle,
        studentId: issue.studentId,
        studentName: issue.studentName,
        amount: issue.fineAmount,
        paid: false,
        dateAdded: todayStr
      });
    }
  }

  dbInstance.save();
  dbInstance.logActivity(issue.studentId, "Book Returned", `Returned '${issue.bookTitle}' in ${issue.conditionOnReturn} condition.`);
  dbInstance.addNotification(issue.studentId, "system", "Book Returned", `Book '${issue.bookTitle}' has been successfully returned.`);

  res.json({ success: true, issue });
});

// Renew Book
app.post('/api/issues/:id/renew', (req, res) => {
  const { loggedInUserId } = req.body;
  const db = dbInstance.get();

  const issue = db.issues.find(i => i.id === req.params.id);
  if (!issue) return res.status(404).json({ message: "Issue record not found" });
  if (issue.status === 'returned') return res.status(400).json({ message: "Cannot renew an already returned book" });

  if (issue.renewalCount >= db.settings.renewLimit) {
    return res.status(400).json({ message: `Maximum renewal limit of ${db.settings.renewLimit} times has been reached.` });
  }

  // Check if book has reservations. If yes, renewal is blocked
  const hasReservations = db.reservations.some(r => r.bookId === issue.bookId && r.status === 'pending');
  if (hasReservations) {
    return res.status(400).json({ message: "Renewal blocked: This book has pending reservations by other students." });
  }

  // Renew
  const newDueDate = new Date(issue.dueDate);
  newDueDate.setDate(newDueDate.getDate() + db.settings.loanDurationDays);
  
  issue.dueDate = newDueDate.toISOString().split('T')[0];
  issue.renewalCount += 1;
  issue.status = "issued"; // clear overdue status if renewed successfully
  issue.fineAmount = 0; // Reset fine if cleared

  dbInstance.save();
  dbInstance.logActivity(issue.studentId, "Book Renewed", `Renewed '${issue.bookTitle}' (Renewal: ${issue.renewalCount}/${db.settings.renewLimit})`);
  dbInstance.addNotification(issue.studentId, "system", "Book Renewed", `Successfully renewed '${issue.bookTitle}'. New due date is ${issue.dueDate}`);

  res.json({ success: true, issue });
});

// Fines
app.get('/api/fines', (req, res) => {
  const { studentId } = req.query;
  const db = dbInstance.get();
  
  if (studentId) {
    return res.json(db.fines.filter(f => f.studentId === studentId));
  }
  res.json(db.fines);
});

// Pay Fine
app.post('/api/fines/:id/pay', (req, res) => {
  const { paymentMethod } = req.body;
  const db = dbInstance.get();

  const fine = db.fines.find(f => f.id === req.params.id);
  if (!fine) return res.status(404).json({ message: "Fine record not found" });

  fine.paid = true;
  fine.datePaid = new Date().toISOString().split('T')[0];
  fine.paymentMethod = paymentMethod || "UPI";

  // Also update corresponding issue fine status
  const issue = db.issues.find(i => i.id === fine.issueId);
  if (issue) {
    issue.finePaid = true;
    issue.fineAmount = 0; // Clear outstanding fine
  }

  dbInstance.save();
  dbInstance.logActivity(fine.studentId, "Fine Paid", `Paid fine of ₹${fine.amount} for '${fine.bookTitle}' via ${fine.paymentMethod}`);
  dbInstance.addNotification(fine.studentId, "fine", "Fine Cleared", `Your fine of ₹${fine.amount} has been successfully paid and settled.`);

  res.json({ success: true, fine });
});

// Reservations
app.get('/api/reservations', (req, res) => {
  const { studentId } = req.query;
  const db = dbInstance.get();
  if (studentId) {
    return res.json(db.reservations.filter(r => r.studentId === studentId));
  }
  res.json(db.reservations);
});

// Create Reservation
app.post('/api/reservations/create', (req, res) => {
  const { bookId, studentId } = req.body;
  const db = dbInstance.get();

  const book = db.books.find(b => b.id === bookId);
  const student = db.users.find(u => u.id === studentId);

  if (!book) return res.status(404).json({ message: "Book not found" });
  if (!student) return res.status(404).json({ message: "Student not found" });

  // Check if student already has active reservation for this book
  const activeRes = db.reservations.some(r => r.bookId === book.id && r.studentId === student.id && r.status === 'pending');
  if (activeRes) {
    return res.status(400).json({ message: "You have already reserved this book." });
  }

  // Count existing reservations to determine queue position
  const queuePos = db.reservations.filter(r => r.bookId === book.id && r.status === 'pending').length + 1;

  const newRes: Reservation = {
    id: "R" + Math.floor(Math.random() * 1000000),
    bookId: book.id,
    bookTitle: book.title,
    studentId: student.id,
    studentName: student.fullName,
    reserveDate: new Date().toISOString().split('T')[0],
    queuePosition: queuePos,
    status: "pending"
  };

  db.reservations.push(newRes);
  book.reservedCopies += 1;
  dbInstance.save();

  dbInstance.logActivity(student.id, "Book Reserved", `Placed a reservation for '${book.title}' (Queue Position: ${queuePos})`);
  dbInstance.addNotification(student.id, "reservation_available", "Book Reservation", `Successfully reserved '${book.title}'. Current queue position: ${queuePos}`);

  res.json({ success: true, reservation: newRes });
});

// Cancel Reservation
app.post('/api/reservations/:id/cancel', (req, res) => {
  const db = dbInstance.get();
  const resIndex = db.reservations.findIndex(r => r.id === req.params.id);
  if (resIndex === -1) return res.status(404).json({ message: "Reservation not found" });

  const reservation = db.reservations[resIndex];
  reservation.status = "expired";

  const book = db.books.find(b => b.id === reservation.bookId);
  if (book) {
    book.reservedCopies = Math.max(0, book.reservedCopies - 1);
  }

  dbInstance.save();
  dbInstance.logActivity(reservation.studentId, "Reservation Cancelled", `Cancelled reservation for '${reservation.bookTitle}'`);
  res.json({ success: true });
});

// Visitors Log
app.get('/api/visitors', (req, res) => {
  res.json(dbInstance.get().visitors);
});

app.post('/api/visitors/log', (req, res) => {
  const { name, department, purpose } = req.body;
  const db = dbInstance.get();

  const newVisitor = {
    id: "V" + Math.floor(Math.random() * 1000000),
    name: name || "Anonymous Visitor",
    department: department || "CSE",
    purpose: purpose || "Study / Reading",
    timestamp: new Date().toISOString()
  };

  db.visitors.unshift(newVisitor);
  dbInstance.save();
  res.json({ success: true, visitor: newVisitor });
});

// Notifications
app.get('/api/notifications', (req, res) => {
  const { userId } = req.query;
  const db = dbInstance.get();
  if (userId) {
    return res.json(db.notifications.filter(n => n.userId === userId));
  }
  res.json(db.notifications);
});

app.post('/api/notifications/:id/read', (req, res) => {
  const db = dbInstance.get();
  const notification = db.notifications.find(n => n.id === req.params.id);
  if (notification) {
    notification.read = true;
    dbInstance.save();
  }
  res.json({ success: true });
});

// Audit Trail Activity Logs
app.get('/api/activity-logs', (req, res) => {
  res.json(dbInstance.get().activityLogs);
});

// Settings Management
app.get('/api/settings', (req, res) => {
  res.json(dbInstance.get().settings);
});

app.post('/api/settings/update', (req, res) => {
  const { libraryName, address, phone, email, maxBooks, loanDuration, finePerDay, renewLimit, loggedInUserId } = req.body;
  const db = dbInstance.get();

  db.settings = {
    libraryName: libraryName || db.settings.libraryName,
    address: address || db.settings.address,
    phone: phone || db.settings.phone,
    email: email || db.settings.email,
    workingHours: db.settings.workingHours,
    maxBooksPerStudent: Number(maxBooks) || db.settings.maxBooksPerStudent,
    loanDurationDays: Number(loanDuration) || db.settings.loanDurationDays,
    finePerDayRupees: Number(finePerDay) || db.settings.finePerDayRupees,
    renewLimit: Number(renewLimit) || db.settings.renewLimit
  };

  dbInstance.save();
  dbInstance.logActivity(loggedInUserId || "U001", "Settings Updated", "Updated library parameters.");
  res.json({ success: true, settings: db.settings });
});

// Database Backup / Export
app.get('/api/backup/download', (req, res) => {
  const db = dbInstance.get();
  res.setHeader('Content-disposition', 'attachment; filename=library_backup.json');
  res.setHeader('Content-type', 'application/json');
  res.write(JSON.stringify(db, null, 2));
  res.end();
});

// Restore Backup
app.post('/api/backup/restore', (req, res) => {
  const { databaseJson, loggedInUserId } = req.body;
  if (!databaseJson) return res.status(400).json({ message: "No data payload found" });

  try {
    const parsed = typeof databaseJson === 'string' ? JSON.parse(databaseJson) : databaseJson;
    if (!parsed.users || !parsed.books || !parsed.issues) {
      return res.status(400).json({ message: "Invalid backup format: missing key database nodes." });
    }

    fs.writeFileSync(path.join(process.cwd(), 'database.json'), JSON.stringify(parsed, null, 2), 'utf8');
    // Reload database
    const dbInst = dbInstance as any;
    dbInst.data = parsed;

    dbInstance.logActivity(loggedInUserId || "U001", "Database Restored", "Successfully restored database from file backup.");
    res.json({ success: true });
  } catch (err: any) {
    res.status(500).json({ message: "Failed to restore: " + err.message });
  }
});

// GEMINI API ENDPOINTS

// 1. AI Personalized Smart Recommendations
app.post('/api/gemini/recommendations', async (req, res) => {
  const { studentId } = req.body;
  const db = dbInstance.get();

  const student = db.users.find(u => u.id === studentId);
  const studentIssues = db.issues.filter(i => i.studentId === studentId);
  const categoriesInLibrary = Array.from(new Set(db.books.map(b => b.category)));
  const booksOverview = db.books.map(b => ({
    id: b.id,
    title: b.title,
    author: b.author,
    category: b.category,
    description: b.description
  }));

  const gemini = initGemini();
  if (!gemini) {
    // Graceful fallback recommendations if no key available
    const recommended = db.books.slice(0, 3);
    return res.json({
      recommendations: recommended,
      rationale: "AI engine is currently in offline demonstration mode. These recommended reads are selected based on top-rated university curriculum books in our catalog."
    });
  }

  const studentHistoryStr = studentIssues.map(i => `${i.bookTitle} (${i.status})`).join(', ');
  const prompt = `You are an elite, smart university library recommendation system.
Student Name: ${student?.fullName || "Student"}
Student Department/Branch: ${student?.branch || "CSE"}
Borrowed History: [${studentHistoryStr || "No history yet"}]
Library Book Catalog: ${JSON.stringify(booksOverview)}
Available Library Categories: ${categoriesInLibrary.join(', ')}

Instructions:
Select exactly 3 books from the Library Book Catalog that are highly suitable and tailored for this student.
Format your response exactly as a JSON object containing:
1. "bookIds": an array of 3 string IDs corresponding to selected books (e.g., ["B001", "B002", "B003"])
2. "rationale": a short paragraph (2-3 sentences) explaining to the student why these books are recommended for them.

Respond ONLY with the raw JSON.`;

  try {
    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text ? response.text.trim() : "{}";
    const data = JSON.parse(text);
    
    // Map IDs to actual book objects
    const recommendedBooks = db.books.filter(b => data.bookIds?.includes(b.id));
    res.json({
      recommendations: recommendedBooks.length > 0 ? recommendedBooks : db.books.slice(0, 3),
      rationale: data.rationale || "Recommended based on your academic path and interest in tech."
    });
  } catch (error) {
    console.error("Gemini Recommendations Error:", error);
    res.json({
      recommendations: db.books.slice(0, 3),
      rationale: "Recommended based on your academic branch."
    });
  }
});

// 2. AI Review Summarization
app.post('/api/gemini/summarize-review', async (req, res) => {
  const { bookId } = req.body;
  const db = dbInstance.get();

  const book = db.books.find(b => b.id === bookId);
  const reviews = db.reviews.filter(r => r.bookId === bookId);

  if (!book) return res.status(404).json({ message: "Book not found" });

  const gemini = initGemini();
  if (!gemini || reviews.length === 0) {
    return res.json({
      summary: reviews.length > 0
        ? `Consolidated Reviews: Students found this book extremely valuable, praising its clarity and relevance to coursework.`
        : `No student reviews available yet to summarize.`
    });
  }

  const reviewsText = reviews.map(r => `${r.username} (Rating: ${r.rating}): ${r.comment}`).join('\n');
  const prompt = `Summarize these student reviews for the book '${book.title}' by ${book.author}.
Reviews:
${reviewsText}

Create a single paragraph summary (max 3 sentences) highlighting the general consensus of students. Make it look professional and academic.`;

  try {
    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt
    });

    res.json({ summary: response.text ? response.text.trim() : "Excellent reception from academic peers." });
  } catch (error) {
    res.json({ summary: "Summary temporarily unavailable. Reviewers found this book highly clear." });
  }
});

// 3. Smart Helpdesk AI Chatbot
app.post('/api/gemini/chat', async (req, res) => {
  const { message, chatHistory } = req.body;
  const db = dbInstance.get();

  const gemini = initGemini();
  if (!gemini) {
    // Offline Mock Responses
    let reply = "Hello! I am your Smart Library Desk Assistant. Since the Gemini API key is not currently linked, I can help you with default offline questions. For example: our timings are Monday to Saturday, 8 AM to 10 PM. Student memberships allow up to 4 book loans for 14 days.";
    const lower = message.toLowerCase();
    if (lower.includes('timing') || lower.includes('hours') || lower.includes('open')) {
      reply = `The library is open from Monday to Saturday, 08:00 AM to 10:00 PM, and on Sundays from 10:00 AM to 05:00 PM.`;
    } else if (lower.includes('book') || lower.includes('how many') || lower.includes('duration')) {
      reply = `Under your membership guidelines, you can borrow up to ${db.settings.maxBooksPerStudent} books for a duration of ${db.settings.loanDurationDays} days. Overdue charges are ₹${db.settings.finePerDayRupees} per day.`;
    } else if (lower.includes('fine') || lower.includes('charges')) {
      reply = `Overdue fines accrue automatically at a rate of ₹${db.settings.finePerDayRupees}/day once a book exceeds its return due date. You can pay outstanding fines via the UPI / Cards Fine module.`;
    }
    return res.json({ reply });
  }

  // Create chat parameters with system instructions about library settings and data context
  const systemIns = `You are 'Lumina', the Smart Digital Library Concierge Assistant at Smart Library Management System.
Library settings:
Name: ${db.settings.libraryName}
Working hours: ${db.settings.workingHours}
Loan Rules: Student can borrow max ${db.settings.maxBooksPerStudent} books, for ${db.settings.loanDurationDays} days.
Late fine: ₹${db.settings.finePerDayRupees}/day.
Renew limit: up to ${db.settings.renewLimit} renewals.
Current catalog has computer science, literature, engineering, mathematics, physics.

Be professional, extremely courteous, academically minded, and highly helpful. Assist the student with locating books, checking rules, or understanding membership options.`;

  try {
    // Convert history format to gemini-sdk compatible structure
    const contents: any[] = [];
    if (chatHistory && Array.isArray(chatHistory)) {
      chatHistory.forEach(h => {
        contents.push({
          role: h.role === 'user' ? 'user' : 'model',
          parts: [{ text: h.text }]
        });
      });
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await gemini.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: systemIns,
        temperature: 0.7
      }
    });

    res.json({ reply: response.text ? response.text.trim() : "I am here to assist with library inquiries." });
  } catch (error) {
    console.error("Gemini Assistant Chat Error:", error);
    res.json({ reply: "I'm experiencing connectivity issues with the campus server. How can I help you offline?" });
  }
});


// FRONTEND ASSET SERVING & VITE CONFIG

async function startServer() {
  // Setup Vite middleware in development mode
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve build output files in production mode
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Smart Library Express + Vite Server running on port ${PORT}`);
  });
}

startServer();
