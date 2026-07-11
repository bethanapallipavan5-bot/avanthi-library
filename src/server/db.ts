import fs from 'fs';
import path from 'path';
import { Book, User, Issue, Reservation, Fine, Notification, Review, ActivityLog, Visitor, LibrarySettings, LibraryStats } from '../types';

const DB_FILE = path.join(process.cwd(), 'database.json');

export interface DatabaseSchema {
  users: User[];
  books: Book[];
  issues: Issue[];
  reservations: Reservation[];
  fines: Fine[];
  notifications: Notification[];
  reviews: Review[];
  activityLogs: ActivityLog[];
  visitors: Visitor[];
  settings: LibrarySettings;
}

const DEFAULT_SETTINGS: LibrarySettings = {
  libraryName: "Smart Library Management System",
  logoUrl: "",
  address: "Central Library Hub, Main Block, Sector-4",
  phone: "+1-555-0199",
  email: "library@studentportal.edu",
  workingHours: "Monday - Saturday: 08:00 AM - 10:00 PM | Sunday: 10:00 AM - 05:00 PM",
  maxBooksPerStudent: 4,
  loanDurationDays: 14,
  finePerDayRupees: 5,
  renewLimit: 4
};

const SEED_BOOKS: Book[] = [
  {
    id: "B001",
    bookNumber: "BK-2026-0001",
    title: "Introduction to Algorithms",
    subtitle: "Third Edition",
    author: "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, Clifford Stein",
    publisher: "MIT Press",
    edition: "3rd",
    isbn: "9780262033848",
    language: "English",
    category: "Computer Science",
    subject: "Data Structures & Algorithms",
    shelf: "CS-04",
    rack: "R-02",
    floor: "1st Floor",
    year: 2009,
    pages: 1312,
    price: 3200,
    condition: "Good",
    description: "The bible of algorithms. Comprehensive introduction to the modern study of computer algorithms. It covers a broad range of algorithms in depth, yet makes their design and analysis accessible to all levels of readers.",
    keywords: ["algorithms", "sorting", "graphs", "dynamic programming", "data structures"],
    availableCopies: 8,
    totalCopies: 10,
    reservedCopies: 1,
    borrowCount: 45,
    rating: 4.8,
    reviewsCount: 12,
    coverImage: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&q=80&w=600",
    qrCode: "ISBN-9780262033848",
    barcode: "9780262033848",
    isHighDemand: true,
    status: "Available"
  },
  {
    id: "B002",
    bookNumber: "BK-2026-0002",
    title: "Clean Code",
    subtitle: "A Handbook of Agile Software Craftsmanship",
    author: "Robert C. Martin",
    publisher: "Prentice Hall",
    edition: "1st",
    isbn: "9780132350884",
    language: "English",
    category: "Computer Science",
    subject: "Software Engineering",
    shelf: "CS-02",
    rack: "R-01",
    floor: "1st Floor",
    year: 2008,
    pages: 464,
    price: 1850,
    condition: "New",
    description: "Even bad code can function. But if code isn't clean, it can bring a development organization to its knees. Every year, countless hours and significant resources are lost because of poorly written code.",
    keywords: ["clean code", "agile", "refactoring", "software development"],
    availableCopies: 5,
    totalCopies: 5,
    reservedCopies: 0,
    borrowCount: 68,
    rating: 4.9,
    reviewsCount: 24,
    coverImage: "https://images.unsplash.com/photo-1532012197267-da84d127e765?auto=format&fit=crop&q=80&w=600",
    qrCode: "ISBN-9780132350884",
    barcode: "9780132350884",
    isHighDemand: true,
    status: "Available"
  },
  {
    id: "B003",
    bookNumber: "BK-2026-0003",
    title: "A Brief History of Time",
    subtitle: "From the Big Bang to Black Holes",
    author: "Stephen Hawking",
    publisher: "Bantam Books",
    edition: "Updated",
    isbn: "9780553380163",
    language: "English",
    category: "Physics",
    subject: "Cosmology",
    shelf: "PH-01",
    rack: "R-05",
    floor: "2nd Floor",
    year: 1998,
    pages: 212,
    price: 750,
    condition: "Good",
    description: "A landmark volume in science writing by one of the great minds of our time, Stephen Hawking's book explores the most profound questions of cosmology, time, and gravity.",
    keywords: ["physics", "universe", "time", "cosmology", "hawking", "black holes"],
    availableCopies: 3,
    totalCopies: 4,
    reservedCopies: 0,
    borrowCount: 29,
    rating: 4.7,
    reviewsCount: 8,
    coverImage: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=600",
    qrCode: "ISBN-9780553380163",
    barcode: "9780553380163",
    isHighDemand: false,
    status: "Available"
  },
  {
    id: "B004",
    bookNumber: "BK-2026-0004",
    title: "Quantum Mechanics: The Theoretical Minimum",
    subtitle: "What You Need to Know to Start Doing Physics",
    author: "Leonard Susskind, Art Friedman",
    publisher: "Basic Books",
    edition: "1st",
    isbn: "9780465062058",
    language: "English",
    category: "Physics",
    subject: "Quantum Physics",
    shelf: "PH-03",
    rack: "R-02",
    floor: "2nd Floor",
    year: 2014,
    pages: 384,
    price: 1200,
    condition: "Good",
    description: "From the bestselling author of The Theoretical Minimum, a helpful, clear, and elegant introduction to quantum mechanics for serious amateur physicists.",
    keywords: ["physics", "quantum", "mathematics", "theory"],
    availableCopies: 1,
    totalCopies: 3,
    reservedCopies: 1,
    borrowCount: 18,
    rating: 4.5,
    reviewsCount: 4,
    coverImage: "https://images.unsplash.com/photo-1618666012114-a3c2a5ce6aba?auto=format&fit=crop&q=80&w=600",
    qrCode: "ISBN-9780465062058",
    barcode: "9780465062058",
    isHighDemand: false,
    status: "Available"
  },
  {
    id: "B005",
    bookNumber: "BK-2026-0005",
    title: "Thomas' Calculus",
    subtitle: "Fourteenth Edition in SI Units",
    author: "George B. Thomas, Joel Hass, Christopher Heil, Maurice Weir",
    publisher: "Pearson",
    edition: "14th",
    isbn: "9781292253152",
    language: "English",
    category: "Mathematics",
    subject: "Calculus",
    shelf: "MA-01",
    rack: "R-01",
    floor: "2nd Floor",
    year: 2018,
    pages: 1200,
    price: 2400,
    condition: "Fair",
    description: "Calculus textbook for science and engineering students. Highly respected pedagogy, clear explanations, and rich problem sets that guide students to true mathematical understanding.",
    keywords: ["calculus", "derivatives", "integrals", "math", "engineering math"],
    availableCopies: 2,
    totalCopies: 6,
    reservedCopies: 0,
    borrowCount: 52,
    rating: 4.6,
    reviewsCount: 15,
    coverImage: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=600",
    qrCode: "ISBN-9781292253152",
    barcode: "9781292253152",
    isHighDemand: true,
    status: "Available"
  },
  {
    id: "B006",
    bookNumber: "BK-2026-0006",
    title: "To Kill a Mockingbird",
    subtitle: "",
    author: "Harper Lee",
    publisher: "J.B. Lippincott & Co.",
    edition: "Reissue",
    isbn: "9780061120084",
    language: "English",
    category: "Literature",
    subject: "Classic Fiction",
    shelf: "LT-01",
    rack: "R-03",
    floor: "Ground Floor",
    year: 1960,
    pages: 324,
    price: 499,
    condition: "Excellent",
    description: "Compassionate, dramatic, and deeply moving, To Kill a Mockingbird takes readers to the roots of human behavior - to innocence and experience, kindness and cruelty, love and hatred.",
    keywords: ["fiction", "classics", "literature", "harper lee"],
    availableCopies: 4,
    totalCopies: 4,
    reservedCopies: 0,
    borrowCount: 33,
    rating: 4.9,
    reviewsCount: 30,
    coverImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=600",
    qrCode: "ISBN-9780061120084",
    barcode: "9780061120084",
    isHighDemand: false,
    status: "Available"
  },
  {
    id: "B007",
    bookNumber: "BK-2026-0007",
    title: "Structural Analysis",
    subtitle: "Tenth Edition in SI Units",
    author: "Russell C. Hibbeler",
    publisher: "Pearson",
    edition: "10th",
    isbn: "9781292203362",
    language: "English",
    category: "Engineering",
    subject: "Civil Engineering",
    shelf: "EG-04",
    rack: "R-03",
    floor: "1st Floor",
    year: 2017,
    pages: 720,
    price: 2800,
    condition: "Good",
    description: "An in-depth presentation of the theory and application of structural analysis as it applies to trusses, beams, and frames, with high quality realistic illustrations and problems.",
    keywords: ["engineering", "civil", "structural", "analysis", "mechanics"],
    availableCopies: 2,
    totalCopies: 3,
    reservedCopies: 0,
    borrowCount: 14,
    rating: 4.4,
    reviewsCount: 5,
    coverImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&q=80&w=600",
    qrCode: "ISBN-9781292203362",
    barcode: "9781292203362",
    isHighDemand: false,
    status: "Available"
  }
];

const SEED_USERS: User[] = [
  {
    id: "U001",
    username: "admin",
    email: "admin@studentportal.edu",
    role: "admin",
    fullName: "Dr. Alok Sharma",
    gender: "Male",
    dob: "1975-04-12",
    department: "Administration",
    phone: "+91-9876543210",
    profilePhoto: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300",
    membershipStatus: "active"
  },
  {
    id: "U002",
    username: "librarian",
    email: "savitri.lib@studentportal.edu",
    role: "librarian",
    fullName: "Mrs. Savitri Devi",
    gender: "Female",
    dob: "1982-08-24",
    department: "Library Sciences",
    phone: "+91-8765432109",
    profilePhoto: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300",
    membershipStatus: "active"
  },
  {
    id: "U003",
    username: "student",
    email: "bethanapallipavan5@gmail.com",
    role: "student",
    fullName: "Pavan Kumar",
    rollNumber: "2201CS35",
    registrationNumber: "REG-2024-81930",
    libraryId: "LIB-2026-9481",
    gender: "Male",
    dob: "2004-05-18",
    department: "Computer Science & Engineering",
    branch: "B.Tech CSE",
    semester: "6th Semester",
    section: "A",
    phone: "+91-7654321098",
    address: "Room 104, Hostel-D, Main Campus, New Delhi",
    bloodGroup: "O+",
    admissionYear: "2024",
    membershipStatus: "active",
    membershipExpiry: "2028-05-30",
    guardianName: "B. Srinivasa Rao",
    emergencyContact: "+91-9988776655",
    achievements: ["Top Reader of the Month (March 2026)", "A+ Grade Coding Contest Winner"],
    profilePhoto: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300",
    qrCode: "LIB-2026-9481",
    barcode: "LIB20269481"
  },
  {
    id: "U004",
    username: "student2",
    email: "neha.sinha@studentportal.edu",
    role: "student",
    fullName: "Neha Sinha",
    rollNumber: "2201EE12",
    registrationNumber: "REG-2024-81092",
    libraryId: "LIB-2026-2184",
    gender: "Female",
    dob: "2004-11-02",
    department: "Electrical Engineering",
    branch: "B.Tech EE",
    semester: "6th Semester",
    section: "B",
    phone: "+91-7012345678",
    address: "Hostel-G, Main Campus, New Delhi",
    bloodGroup: "A+",
    admissionYear: "2024",
    membershipStatus: "active",
    membershipExpiry: "2028-05-30",
    guardianName: "M. K. Sinha",
    emergencyContact: "+91-9122334455",
    achievements: ["Engineering Design Runner-Up"],
    profilePhoto: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300",
    qrCode: "LIB-2026-2184",
    barcode: "LIB20262184"
  }
];

const SEED_ISSUES: Issue[] = [
  {
    id: "I001",
    bookId: "B001",
    bookTitle: "Introduction to Algorithms",
    studentId: "U003",
    studentName: "Pavan Kumar",
    issueDate: "2026-06-15",
    dueDate: "2026-06-29",
    returnedDate: "2026-06-28",
    issuedBy: "Savitri Devi",
    status: "returned",
    fineAmount: 0,
    finePaid: false,
    conditionOnReturn: "Good",
    renewalCount: 0
  },
  {
    id: "I002",
    bookId: "B002",
    bookTitle: "Clean Code",
    studentId: "U003",
    studentName: "Pavan Kumar",
    issueDate: "2026-06-10",
    dueDate: "2026-06-24",
    returnedDate: "2026-06-26",
    issuedBy: "Savitri Devi",
    status: "returned",
    fineAmount: 10, // 2 days late, 5 per day = 10
    finePaid: true,
    conditionOnReturn: "Good",
    renewalCount: 1,
    remarks: "Returned 2 days late, paid fine"
  },
  {
    id: "I003",
    bookId: "B005",
    bookTitle: "Thomas' Calculus",
    studentId: "U003",
    studentName: "Pavan Kumar",
    issueDate: "2026-07-02",
    dueDate: "2026-07-16",
    issuedBy: "Savitri Devi",
    status: "issued",
    fineAmount: 0,
    finePaid: false,
    renewalCount: 0
  },
  {
    id: "I004",
    bookId: "B004",
    bookTitle: "Quantum Mechanics: The Theoretical Minimum",
    studentId: "U004",
    studentName: "Neha Sinha",
    issueDate: "2026-06-20",
    dueDate: "2026-07-04",
    issuedBy: "Savitri Devi",
    status: "overdue", // today is July 11, due July 4 -> 7 days overdue
    fineAmount: 35, // 7 days late * 5 rupees = 35
    finePaid: false,
    renewalCount: 0
  }
];

const SEED_RESERVATIONS: Reservation[] = [
  {
    id: "R001",
    bookId: "B001",
    bookTitle: "Introduction to Algorithms",
    studentId: "U004",
    studentName: "Neha Sinha",
    reserveDate: "2026-07-08",
    queuePosition: 1,
    status: "pending"
  },
  {
    id: "R002",
    bookId: "B004",
    bookTitle: "Quantum Mechanics: The Theoretical Minimum",
    studentId: "U003",
    studentName: "Pavan Kumar",
    reserveDate: "2026-07-09",
    queuePosition: 1,
    status: "pending"
  }
];

const SEED_FINES: Fine[] = [
  {
    id: "F001",
    issueId: "I002",
    bookTitle: "Clean Code",
    studentId: "U003",
    studentName: "Pavan Kumar",
    amount: 10,
    paid: true,
    dateAdded: "2026-06-26",
    datePaid: "2026-06-26",
    paymentMethod: "UPI"
  },
  {
    id: "F002",
    issueId: "I004",
    bookTitle: "Quantum Mechanics: The Theoretical Minimum",
    studentId: "U004",
    studentName: "Neha Sinha",
    amount: 35,
    paid: false,
    dateAdded: "2026-07-05"
  }
];

const SEED_REVIEWS: Review[] = [
  {
    id: "REV001",
    bookId: "B001",
    username: "Pavan Kumar",
    rating: 5,
    comment: "This book is essential for anyone wanting to build a real career in computer science. Algorithms are explained in strict, mathematical but clear language.",
    likes: 12,
    date: "2026-06-28"
  },
  {
    id: "REV002",
    bookId: "B002",
    username: "Pavan Kumar",
    rating: 5,
    comment: "An incredible handbook that completely changed how I think about variable names, function size, and program structures. A must-read!",
    likes: 8,
    date: "2026-06-26"
  }
];

const SEED_NOTIFICATIONS: Notification[] = [
  {
    id: "N001",
    userId: "U003",
    title: "Book Overdue Warning",
    message: "Your issued book 'Clean Code' was due on 2026-06-24. Please return it to avoid further fine.",
    date: "2026-06-25",
    read: true,
    type: "overdue"
  },
  {
    id: "N002",
    userId: "U003",
    title: "Fine Added",
    message: "A fine of ₹10 was charged for returning 'Clean Code' 2 days late.",
    date: "2026-06-26",
    read: true,
    type: "fine"
  },
  {
    id: "N003",
    userId: "U004",
    title: "Book Due Tomorrow",
    message: "Your issued book 'Quantum Mechanics' is due tomorrow on 2026-07-04.",
    date: "2026-07-03",
    read: false,
    type: "due_tomorrow"
  }
];

const SEED_ACTIVITY_LOGS: ActivityLog[] = [
  {
    id: "A001",
    userId: "U002",
    username: "librarian",
    role: "librarian",
    action: "Book Issued",
    details: "Issued 'Thomas' Calculus' to Pavan Kumar (U003)",
    timestamp: "2026-07-02T11:42:00"
  },
  {
    id: "A002",
    userId: "U003",
    username: "student",
    role: "student",
    action: "Book Reservation",
    details: "Reserved 'Quantum Mechanics: The Theoretical Minimum'",
    timestamp: "2026-07-09T15:20:00"
  },
  {
    id: "A003",
    userId: "U001",
    username: "admin",
    role: "admin",
    action: "Settings Updated",
    details: "Updated library fine per day to ₹5",
    timestamp: "2026-07-10T10:00:00"
  }
];

const SEED_VISITORS: Visitor[] = [
  { id: "V001", name: "Rahul Singh", department: "Mechanical", purpose: "Study / Self-study", timestamp: "2026-07-11T09:15:00" },
  { id: "V002", name: "Ananya Roy", department: "CSE", purpose: "Book Issue", timestamp: "2026-07-11T09:40:00" },
  { id: "V003", name: "Vikas Dubey", department: "EE", purpose: "Reference Journal", timestamp: "2026-07-11T10:10:00" }
];

export class LibraryDB {
  private data: DatabaseSchema;

  constructor() {
    this.data = this.load();
  }

  private load(): DatabaseSchema {
    let loadedData: DatabaseSchema;
    try {
      if (fs.existsSync(DB_FILE)) {
        const fileContent = fs.readFileSync(DB_FILE, 'utf8');
        loadedData = JSON.parse(fileContent);
      } else {
        loadedData = {
          users: SEED_USERS,
          books: SEED_BOOKS,
          issues: SEED_ISSUES,
          reservations: SEED_RESERVATIONS,
          fines: SEED_FINES,
          notifications: SEED_NOTIFICATIONS,
          reviews: SEED_REVIEWS,
          activityLogs: SEED_ACTIVITY_LOGS,
          visitors: SEED_VISITORS,
          settings: DEFAULT_SETTINGS
        };
      }
    } catch (e) {
      console.error("Error reading db file, falling back to seed", e);
      loadedData = {
        users: SEED_USERS,
        books: SEED_BOOKS,
        issues: SEED_ISSUES,
        reservations: SEED_RESERVATIONS,
        fines: SEED_FINES,
        notifications: SEED_NOTIFICATIONS,
        reviews: SEED_REVIEWS,
        activityLogs: SEED_ACTIVITY_LOGS,
        visitors: SEED_VISITORS,
        settings: DEFAULT_SETTINGS
      };
    }

    // Ensure all books have unique bookNumber and status
    let changed = false;
    loadedData.books.forEach((b, idx) => {
      if (!b.bookNumber) {
        b.bookNumber = `BK-2026-${String(idx + 1).padStart(4, '0')}`;
        changed = true;
      }
      const expectedStatus = b.availableCopies > 0 ? "Available" : "Borrowed";
      if (!b.status || b.status !== expectedStatus) {
        b.status = expectedStatus;
        changed = true;
      }
    });

    if (changed || !fs.existsSync(DB_FILE)) {
      this.saveData(loadedData);
    }
    
    return loadedData;
  }

  private saveData(data: DatabaseSchema) {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
    } catch (e) {
      console.error("Error writing db file", e);
    }
  }

  public get(): DatabaseSchema {
    this.updateOverdueFines();
    return this.data;
  }

  public save() {
    this.saveData(this.data);
  }

  // Update fines for overdue books dynamically
  private updateOverdueFines() {
    const todayStr = new Date().toISOString().split('T')[0];
    let changed = false;

    this.data.issues.forEach(issue => {
      if (issue.status === 'issued' || issue.status === 'overdue') {
        const dueDate = new Date(issue.dueDate);
        const today = new Date(todayStr);
        
        if (today > dueDate) {
          const diffTime = Math.abs(today.getTime() - dueDate.getTime());
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          
          const newFine = diffDays * this.data.settings.finePerDayRupees;
          if (issue.status !== 'overdue' || issue.fineAmount !== newFine) {
            issue.status = 'overdue';
            issue.fineAmount = newFine;
            changed = true;

            // Also check if fine record exists in fines table, if not add or update it
            const existingFine = this.data.fines.find(f => f.issueId === issue.id);
            if (existingFine) {
              if (!existingFine.paid && existingFine.amount !== newFine) {
                existingFine.amount = newFine;
              }
            } else {
              this.data.fines.push({
                id: "F" + Math.floor(Math.random() * 10000),
                issueId: issue.id,
                bookTitle: issue.bookTitle,
                studentId: issue.studentId,
                studentName: issue.studentName,
                amount: newFine,
                paid: false,
                dateAdded: todayStr
              });
            }
          }
        }
      }
    });

    if (changed) {
      this.save();
    }
  }

  public getStats(): LibraryStats {
    const data = this.get();
    
    const collectedFine = data.fines.filter(f => f.paid).reduce((sum, f) => sum + f.amount, 0);
    const pendingFine = data.fines.filter(f => !f.paid).reduce((sum, f) => sum + f.amount, 0);

    const totalStudents = data.users.filter(u => u.role === 'student').length;
    const totalBooks = data.books.reduce((sum, b) => sum + b.totalCopies, 0);
    const availableBooks = data.books.reduce((sum, b) => sum + b.availableCopies, 0);
    const issuedBooks = data.issues.filter(i => i.status === 'issued' || i.status === 'overdue').length;
    const returnedBooks = data.issues.filter(i => i.status === 'returned').length;
    const reservedBooks = data.reservations.filter(r => r.status === 'pending').length;
    const lostBooks = data.books.reduce((sum, b) => sum + (b.totalCopies - b.availableCopies - b.reservedCopies - issuedBooks < 0 ? 0 : 0), 0); // Mocked for safety
    const overdueBooks = data.issues.filter(i => i.status === 'overdue').length;

    // Today's metrics
    const todayStr = new Date().toISOString().split('T')[0];
    const todayVisitors = data.visitors.length; // Pre-seeded or today's count
    const todayIssues = data.issues.filter(i => i.issueDate === todayStr).length;
    const todayReturns = data.issues.filter(i => i.returnedDate === todayStr).length;

    return {
      totalStudents,
      totalBooks,
      availableBooks,
      issuedBooks,
      returnedBooks,
      reservedBooks,
      lostBooks: 0, // Mocked/calculated
      overdueBooks,
      collectedFine,
      pendingFine,
      todayVisitors,
      todayIssues,
      todayReturns
    };
  }

  public logActivity(userId: string, action: string, details: string) {
    const user = this.data.users.find(u => u.id === userId);
    if (!user) return;
    
    const log: ActivityLog = {
      id: "A" + Math.floor(Math.random() * 1000000),
      userId,
      username: user.username,
      role: user.role,
      action,
      details,
      timestamp: new Date().toISOString()
    };
    
    this.data.activityLogs.unshift(log);
    // Keep last 100 logs
    if (this.data.activityLogs.length > 100) {
      this.data.activityLogs = this.data.activityLogs.slice(0, 100);
    }
    this.save();
  }

  public addNotification(userId: string, type: Notification['type'], title: string, message: string) {
    const notif: Notification = {
      id: "N" + Math.floor(Math.random() * 1000000),
      userId,
      title,
      message,
      date: new Date().toISOString().split('T')[0],
      read: false,
      type
    };
    
    this.data.notifications.unshift(notif);
    this.save();
  }
}

export const dbInstance = new LibraryDB();
