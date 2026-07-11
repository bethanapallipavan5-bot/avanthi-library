import React, { useState, useEffect } from 'react';
import { 
  User, Book, Issue, Reservation, Fine, Notification, ActivityLog, Visitor, LibrarySettings, LibraryStats 
} from './types';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import DigitalIDCard from './components/DigitalIDCard';
import AIHelper from './components/AIHelper';
import { StudentLogin } from './components/auth/StudentLogin';
import { StudentRegister } from './components/auth/StudentRegister';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area, PieChart, Pie, Cell, LineChart, Line 
} from 'recharts';
import { 
  BookOpen, Users, Calendar, AlertTriangle, IndianRupee, Clock, Shield, Search, Filter, 
  Plus, Check, X, ShieldAlert, Award, FileText, Download, RotateCcw, ChevronRight, Bookmark, 
  Trash2, Landmark, HelpCircle, Sparkles, MessageCircle, RefreshCw, BarChart2, Star, CheckSquare,
  Settings, Loader2
} from 'lucide-react';

export default function App() {
  // Theme & Preferences State
  const [darkMode, setDarkMode] = useState(true);
  const [accentColor, setAccentColor] = useState<'blue' | 'green' | 'purple'>('blue');

  // Navigation state
  const [activeTab, setActiveTab] = useState('home'); // home, books, detail, portal, dashboard, AI, leaderboard, settings, logs
  
  // Auth state
  const [user, setUser] = useState<User | null>(null);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [forgotPassOpen, setForgotPassOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  // Register state
  const [isRegistering, setIsRegistering] = useState(false);
  const [regUsername, setRegUsername] = useState('');
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regDept, setRegDept] = useState('');

  // Core Data State
  const [stats, setStats] = useState<LibraryStats>({
    totalStudents: 0, totalBooks: 0, availableBooks: 0, issuedBooks: 0, returnedBooks: 0,
    reservedBooks: 0, lostBooks: 0, overdueBooks: 0, collectedFine: 0, pendingFine: 0,
    todayVisitors: 0, todayIssues: 0, todayReturns: 0
  });
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [bookReviews, setBookReviews] = useState<any[]>([]);
  const [aiReviewSummary, setAiReviewSummary] = useState('');
  const [aiSummaryLoading, setAiSummaryLoading] = useState(false);
  
  // Reviews Form State
  const [newRating, setNewRating] = useState(5);
  const [newReviewComment, setNewReviewComment] = useState('');

  // Issues & Portal State
  const [studentIssues, setStudentIssues] = useState<Issue[]>([]);
  const [studentReservations, setStudentReservations] = useState<Reservation[]>([]);
  const [studentFines, setStudentFines] = useState<Fine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [allIssues, setAllIssues] = useState<Issue[]>([]);
  const [allFines, setAllFines] = useState<Fine[]>([]);
  const [allReservations, setAllReservations] = useState<Reservation[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [visitors, setVisitors] = useState<Visitor[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [settings, setSettings] = useState<LibrarySettings | null>(null);

  // Filters & Search State
  const [bookSearch, setBookSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [onlyAvailableFilter, setOnlyAvailableFilter] = useState(false);
  const [sortOrder, setSortOrder] = useState('Newest');

  // Workstation forms
  const [issueStudentRoll, setIssueStudentRoll] = useState('');
  const [issueBookId, setIssueBookId] = useState('');
  
  // Visitor form
  const [visitorName, setVisitorName] = useState('');
  const [visitorDept, setVisitorDept] = useState('');
  const [visitorPurpose, setVisitorPurpose] = useState('');

  // Custom Settings Form State
  const [setLibName, setSetLibName] = useState('');
  const [setLibEmail, setSetLibEmail] = useState('');
  const [setLibPhone, setSetLibPhone] = useState('');
  const [setLibAddress, setSetLibAddress] = useState('');
  const [setMaxBooks, setSetMaxBooks] = useState(4);
  const [setLoanDays, setSetLoanDays] = useState(14);
  const [setFineAmount, setSetFineAmount] = useState(5);

  // Backup restore state
  const [restoreJson, setRestoreJson] = useState('');

  // Add Book Form State
  const [addBookOpen, setAddBookOpen] = useState(false);
  const [addTitle, setAddTitle] = useState('');
  const [addAuthor, setAddAuthor] = useState('');
  const [addIsbn, setAddIsbn] = useState('');
  const [addCategory, setAddCategory] = useState('Computer Science');
  const [addCopies, setAddCopies] = useState(3);
  const [addYear, setAddYear] = useState(2025);
  const [addDesc, setAddDesc] = useState('');
  const [addCover, setAddCover] = useState('');

  // CSV Import State
  const [csvOpen, setCsvOpen] = useState(false);
  const [csvText, setCsvText] = useState('');

  // Toast Feedback State
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Sync class body with Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Accent Styles Mappings
  const styleMap = {
    blue: {
      accentClass: "from-blue-600 to-indigo-600",
      btnAccentClass: "from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700",
      textAccentClass: "text-blue-600 dark:text-blue-400",
      bgAccentClass: "bg-blue-500/10",
      borderAccentClass: "border-blue-500/20",
      ringAccentClass: "focus:ring-blue-500"
    },
    green: {
      accentClass: "from-emerald-600 to-teal-600",
      btnAccentClass: "from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700",
      textAccentClass: "text-emerald-600 dark:text-emerald-400",
      bgAccentClass: "bg-emerald-500/10",
      borderAccentClass: "border-emerald-500/20",
      ringAccentClass: "focus:ring-emerald-500"
    },
    purple: {
      accentClass: "from-purple-600 to-violet-600",
      btnAccentClass: "from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700",
      textAccentClass: "text-purple-600 dark:text-purple-400",
      bgAccentClass: "bg-purple-500/10",
      borderAccentClass: "border-purple-500/20",
      ringAccentClass: "focus:ring-purple-500"
    }
  };

  const { accentClass, btnAccentClass, textAccentClass, bgAccentClass, borderAccentClass, ringAccentClass } = styleMap[accentColor];

  // Load Initial Global Data
  const loadGlobalData = async () => {
    try {
      // Stats
      const resStats = await fetch('/api/stats');
      const dataStats = await resStats.json();
      setStats(dataStats);

      // Books
      const resBooks = await fetch('/api/books');
      const dataBooks = await resBooks.json();
      setBooks(dataBooks);

      // Settings
      const resSettings = await fetch('/api/settings');
      const dataSettings = await resSettings.json();
      setSettings(dataSettings);
      
      // Seed pre-filled settings form
      setSetLibName(dataSettings.libraryName);
      setSetLibEmail(dataSettings.email);
      setSetLibPhone(dataSettings.phone);
      setSetLibAddress(dataSettings.address);
      setSetMaxBooks(dataSettings.maxBooksPerStudent);
      setSetLoanDays(dataSettings.loanDurationDays);
      setSetFineAmount(dataSettings.finePerDayRupees);

      // Logs
      const resLogs = await fetch('/api/activity-logs');
      const dataLogs = await resLogs.json();
      setActivityLogs(dataLogs);

      // Visitors
      const resVisitors = await fetch('/api/visitors');
      const dataVisitors = await resVisitors.json();
      setVisitors(dataVisitors);

      // All Issues, Fines, Reservations (Admin scope)
      const resAllIssues = await fetch('/api/issues');
      const dataAllIssues = await resAllIssues.json();
      setAllIssues(dataAllIssues);

      const resAllFines = await fetch('/api/fines');
      const dataAllFines = await resAllFines.json();
      setAllFines(dataAllFines);

      const resAllReservations = await fetch('/api/reservations');
      const dataAllRes = await resAllReservations.json();
      setAllReservations(dataAllRes);
    } catch (e) {
      console.error("Error loading application data", e);
    }
  };

  useEffect(() => {
    loadGlobalData();
  }, []);

  // Fetch student-specific records
  const fetchStudentRecords = async (studentId: string) => {
    try {
      const resIssues = await fetch(`/api/issues?studentId=${studentId}`);
      const dataIssues = await resIssues.json();
      setStudentIssues(dataIssues);

      const resRes = await fetch(`/api/reservations?studentId=${studentId}`);
      const dataRes = await resRes.json();
      setStudentReservations(dataRes);

      const resFines = await fetch(`/api/fines?studentId=${studentId}`);
      const dataFines = await resFines.json();
      setStudentFines(dataFines);

      const resNotif = await fetch(`/api/notifications?userId=${studentId}`);
      const dataNotif = await resNotif.json();
      setNotifications(dataNotif);
    } catch (err) {
      console.error("Failed fetching student profile maps", err);
    }
  };

  // Toast trigger
  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  // Handle Programmatic Login Success
  const handleLoginSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    showToast(`Welcome back, ${loggedInUser.fullName}!`, 'success');
    
    if (loggedInUser.role === 'student') {
      fetchStudentRecords(loggedInUser.id);
    } else {
      const fetchAdminData = async () => {
        try {
          const resNotif = await fetch(`/api/notifications?userId=${loggedInUser.id}`);
          const dataNotif = await resNotif.json();
          setNotifications(dataNotif);
        } catch (e) {}
      };
      fetchAdminData();
    }
    setActiveTab('home');
  };

  // Switch/Demo quick logins
  const handleQuickLogin = async (role: 'admin' | 'librarian' | 'student') => {
    let u = '';
    let p = '';
    if (role === 'admin') {
      u = 'admin';
      p = 'admin123';
    } else if (role === 'librarian') {
      u = 'librarian';
      p = 'lib123';
    } else {
      u = 'student';
      p = 'student123';
    }

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: u, password: p })
      });
      const data = await response.json();
      if (response.ok) {
        handleLoginSuccess(data.user);
      } else {
        showToast(data.message || "Quick authentication failed.", "error");
      }
    } catch (err) {
      showToast("Server connection error during quick login.", "error");
    }
  };



  // Log Visitors
  const handleLogVisitor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!visitorName) return;

    try {
      const response = await fetch('/api/visitors/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: visitorName, department: visitorDept, purpose: visitorPurpose })
      });
      if (response.ok) {
        showToast("Visitor entry logged successfully.", "success");
        setVisitorName('');
        setVisitorPurpose('');
        loadGlobalData();
      }
    } catch (e) {
      showToast("Error logging visitor", "error");
    }
  };

  // Issue Book Workstation
  const handleIssueBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!issueStudentRoll || !issueBookId) {
      showToast("Student ID and Book ISBN are required.", "error");
      return;
    }

    try {
      const response = await fetch('/api/issues/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookId: issueBookId,
          studentRoll: issueStudentRoll,
          issuedBy: user?.fullName || "Mrs. Savitri Devi"
        })
      });
      const data = await response.json();

      if (response.ok) {
        showToast(`Successfully issued to ${data.issue.studentName}!`, "success");
        setIssueStudentRoll('');
        setIssueBookId('');
        loadGlobalData();
      } else {
        showToast(data.message || "Borrow request failed.", "error");
      }
    } catch (e) {
      showToast("Failed to connect to workstation endpoint.", "error");
    }
  };

  // Return Book Transaction
  const handleReturnBook = async (issueId: string) => {
    try {
      const response = await fetch(`/api/issues/${issueId}/return`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ condition: "Good", remarks: "Returned at portal", loggedInUserId: user?.id })
      });
      if (response.ok) {
        showToast("Book returned and shelved.", "success");
        loadGlobalData();
        if (user && user.role === 'student') {
          fetchStudentRecords(user.id);
        }
      }
    } catch (e) {
      showToast("Return process failed.", "error");
    }
  };

  // Renew Book Transaction
  const handleRenewBook = async (issueId: string) => {
    try {
      const response = await fetch(`/api/issues/${issueId}/renew`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ loggedInUserId: user?.id })
      });
      const data = await response.json();
      if (response.ok) {
        showToast("Book loan renewed successfully.", "success");
        loadGlobalData();
        if (user && user.role === 'student') {
          fetchStudentRecords(user.id);
        }
      } else {
        showToast(data.message || "Renewal blocked.", "error");
      }
    } catch (e) {
      showToast("Renewal process failed.", "error");
    }
  };

  // Pay Fine UPI / Cards Simulator
  const handlePayFine = async (fineId: string) => {
    try {
      const response = await fetch(`/api/fines/${fineId}/pay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paymentMethod: "UPI (Simulated)" })
      });
      if (response.ok) {
        showToast("Fine paid successfully! Status cleared.", "success");
        loadGlobalData();
        if (user && user.role === 'student') {
          fetchStudentRecords(user.id);
        }
      }
    } catch (e) {
      showToast("Fine payment gateway error.", "error");
    }
  };

  // Reserve Book Transaction
  const handleReserveBook = async (bookId: string) => {
    if (!user) {
      showToast("Please sign in to place a reservation.", "info");
      setActiveTab('login');
      return;
    }

    try {
      const response = await fetch('/api/reservations/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId, studentId: user.id })
      });
      const data = await response.json();

      if (response.ok) {
        showToast(`Reservation queued! Position: ${data.reservation.queuePosition}`, "success");
        loadGlobalData();
        fetchStudentRecords(user.id);
      } else {
        showToast(data.message || "Reservation failed.", "error");
      }
    } catch (e) {
      showToast("Error creating reservation queue.", "error");
    }
  };

  // Cancel Reservation
  const handleCancelReservation = async (resId: string) => {
    try {
      const response = await fetch(`/api/reservations/${resId}/cancel`, {
        method: 'POST'
      });
      if (response.ok) {
        showToast("Reservation cancelled.", "success");
        loadGlobalData();
        if (user) fetchStudentRecords(user.id);
      }
    } catch (e) {
      showToast("Failed to cancel reservation", "error");
    }
  };

  // Add Book Review Submit
  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBook) return;

    try {
      const response = await fetch(`/api/books/${selectedBook.id}/review`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rating: newRating,
          comment: newReviewComment,
          username: user?.fullName || "Anonymous Student"
        })
      });

      if (response.ok) {
        showToast("Review submitted successfully!", "success");
        setNewReviewComment('');
        // Reload details
        handleViewBookDetails(selectedBook.id);
        loadGlobalData();
      }
    } catch (e) {
      showToast("Error adding review", "error");
    }
  };

  // AI Summarize Reviews using Gemini
  const handleAiSummarizeReviews = async () => {
    if (!selectedBook) return;
    setAiSummaryLoading(true);
    try {
      const response = await fetch('/api/gemini/summarize-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId: selectedBook.id })
      });
      const data = await response.json();
      setAiReviewSummary(data.summary);
    } catch (e) {
      showToast("Error connecting to Lumina summarizing engine", "error");
    } finally {
      setAiSummaryLoading(false);
    }
  };

  // View Book Details Tab Routing
  const handleViewBookDetails = async (bookId: string) => {
    try {
      const res = await fetch(`/api/books/${bookId}`);
      if (res.ok) {
        const bookData = await res.json();
        setSelectedBook(bookData);
        setBookReviews(bookData.reviews || []);
        setAiReviewSummary(''); // Reset summary
        setActiveTab('detail');
      }
    } catch (e) {
      showToast("Error fetching book card details", "error");
    }
  };

  // Add Custom Book
  const handleAddBookSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!addTitle || !addAuthor) return;

    try {
      const response = await fetch('/api/books/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: addTitle,
          author: addAuthor,
          isbn: addIsbn || Math.floor(Math.random() * 100000000).toString(),
          category: addCategory,
          totalCopies: addCopies,
          year: addYear,
          description: addDesc,
          coverImage: addCover,
          loggedInUserId: user?.id
        })
      });

      if (response.ok) {
        showToast("New book cataloged successfully!", "success");
        setAddBookOpen(false);
        setAddTitle('');
        setAddAuthor('');
        setAddIsbn('');
        setAddDesc('');
        loadGlobalData();
      }
    } catch (e) {
      showToast("Failed to catalog new volume.", "error");
    }
  };

  // Paste CSV Import
  const handleCsvImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!csvText.trim()) return;

    try {
      const response = await fetch('/api/books/import-csv', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ csvText, loggedInUserId: user?.id })
      });
      const data = await response.json();

      if (response.ok) {
        showToast(`CSV Imported successfully! Added ${data.count} books.`, "success");
        setCsvOpen(false);
        setCsvText('');
        loadGlobalData();
      } else {
        showToast(data.message || "CSV parse failure", "error");
      }
    } catch (e) {
      showToast("CSV server connector failed", "error");
    }
  };

  // Update Settings
  const handleUpdateSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/settings/update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          libraryName: setLibName,
          email: setLibEmail,
          phone: setLibPhone,
          address: setLibAddress,
          maxBooks: setMaxBooks,
          loanDuration: setLoanDays,
          finePerDay: setFineAmount,
          loggedInUserId: user?.id
        })
      });

      if (response.ok) {
        showToast("Library system parameters updated.", "success");
        loadGlobalData();
      }
    } catch (e) {
      showToast("Error updating settings", "error");
    }
  };

  // Restore DB Backup
  const handleRestoreBackup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!restoreJson.trim()) return;

    try {
      const response = await fetch('/api/backup/restore', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ databaseJson: restoreJson, loggedInUserId: user?.id })
      });
      if (response.ok) {
        showToast("Database restored successfully!", "success");
        setRestoreJson('');
        loadGlobalData();
      } else {
        const errorData = await response.json();
        showToast(errorData.message || "Restore parse failed.", "error");
      }
    } catch (e) {
      showToast("Restore backup server connector failed.", "error");
    }
  };

  // Wishlist controls
  const toggleWishlist = (bookId: string) => {
    if (wishlist.includes(bookId)) {
      setWishlist(prev => prev.filter(id => id !== bookId));
      showToast("Removed from wishlist.", "info");
    } else {
      setWishlist(prev => [...prev, bookId]);
      showToast("Added to your wishlist!", "success");
    }
  };

  // Mark notification read
  const handleMarkNotificationRead = async (id: string) => {
    try {
      await fetch(`/api/notifications/${id}/read`, { method: 'POST' });
      if (user) {
        fetchStudentRecords(user.id);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = () => {
    setUser(null);
    setStudentIssues([]);
    setStudentReservations([]);
    setStudentFines([]);
    setNotifications([]);
    setUsernameInput('');
    setPasswordInput('');
    showToast("Session logged out successfully.", "info");
    setActiveTab('home');
  };

  // Forgot password
  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    showToast(`Password reset link sent to: ${forgotEmail}`, "success");
    setForgotPassOpen(false);
    setForgotEmail('');
  };

  // Filters calculation
  let filteredBooks = books.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(bookSearch.toLowerCase()) || 
                          b.author.toLowerCase().includes(bookSearch.toLowerCase()) ||
                          b.isbn.includes(bookSearch);
    const matchesCategory = selectedCategory === 'All' || b.category === selectedCategory;
    const matchesAvailable = !onlyAvailableFilter || b.availableCopies > 0;
    return matchesSearch && matchesCategory && matchesAvailable;
  });

  // Sort calculations
  if (sortOrder === 'Newest') {
    filteredBooks.sort((a, b) => b.year - a.year);
  } else if (sortOrder === 'Oldest') {
    filteredBooks.sort((a, b) => a.year - b.year);
  } else if (sortOrder === 'Most Borrowed') {
    filteredBooks.sort((a, b) => b.borrowCount - a.borrowCount);
  } else if (sortOrder === 'Highest Rated') {
    filteredBooks.sort((a, b) => b.rating - a.rating);
  }

  // Pagination indexing
  const totalItems = filteredBooks.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBooksList = filteredBooks.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  // Graph seeds based on real backend data
  const monthlyIssuesData = [
    { name: 'Jan', Issues: 12, Returns: 8, Revenue: 150 },
    { name: 'Feb', Issues: 19, Returns: 15, Revenue: 220 },
    { name: 'Mar', Issues: 32, Returns: 28, Revenue: 340 },
    { name: 'Apr', Issues: 45, Returns: 40, Revenue: 410 },
    { name: 'May', Issues: 38, Returns: 35, Revenue: 300 },
    { name: 'Jun', Issues: stats.todayIssues + 42, Returns: stats.todayReturns + 39, Revenue: stats.collectedFine + 150 },
  ];

  const categoryShareData = [
    { name: 'Computer Science', value: books.filter(b => b.category === 'Computer Science').length },
    { name: 'Physics', value: books.filter(b => b.category === 'Physics').length },
    { name: 'Mathematics', value: books.filter(b => b.category === 'Mathematics').length },
    { name: 'Literature', value: books.filter(b => b.category === 'Literature').length },
    { name: 'Engineering', value: books.filter(b => b.category === 'Engineering').length },
  ].filter(c => c.value > 0);

  const COLORS = ['#3b82f6', '#10b981', '#a855f7', '#f59e0b', '#ec4899'];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 font-sans text-slate-900 dark:text-slate-100 flex flex-col justify-between transition-colors">
      
      {/* Toast Feedback */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-bounce">
          <div className={`px-5 py-3.5 rounded-2xl shadow-xl flex items-center gap-2 border text-sm font-semibold text-white ${
            toast.type === 'success' ? 'bg-emerald-600 border-emerald-500' :
            toast.type === 'error' ? 'bg-rose-600 border-rose-500' : 'bg-slate-800 border-slate-700'
          }`}>
            {toast.type === 'success' ? <Check className="w-4 h-4 shrink-0" /> : <ShieldAlert className="w-4 h-4 shrink-0" />}
            {toast.message}
          </div>
        </div>
      )}

      {/* Header Widget */}
      <Header
        user={user}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        onLogout={handleLogout}
        onNavigateToTab={(tab) => {
          setActiveTab(tab);
          setCurrentPage(1);
        }}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        accentColor={accentColor}
        setAccentColor={setAccentColor}
        accentClass={accentClass}
      />

      {/* Sidebar Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full flex flex-col md:flex-row gap-8">
        
        {/* Navigation Sidebar Drawer */}
        <aside className="w-full md:w-64 shrink-0 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm space-y-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 block px-3 mb-2">Navigation</span>
            {[
              { id: 'home', label: '🏠 Home', icon: Landmark, roles: ['guest', 'admin', 'librarian', 'student'] },
              { id: 'books', label: '📚 Books Catalog', icon: BookOpen, roles: ['guest', 'admin', 'librarian', 'student'] },
              { id: 'portal', label: '📖 My Borrowed Books', icon: Bookmark, roles: ['student'] },
              { id: 'borrowHistory', label: '🕒 Borrow History', icon: Clock, roles: ['student'] },
              { id: 'profile', label: '👤 Profile', icon: Users, roles: ['student'] },
              { id: 'contact', label: '📞 Contact', icon: HelpCircle, roles: ['student', 'guest'] },
              { id: 'dashboard', label: 'Control Panel', icon: BarChart2, roles: ['admin', 'librarian'] },
              { id: 'AI', label: 'Lumina AI Hub', icon: Sparkles, roles: ['student', 'admin', 'librarian'] },
              { id: 'leaderboard', label: 'Leaderboard', icon: Award, roles: ['student', 'admin', 'librarian'] },
              { id: 'logs', label: 'Audit Log Trail', icon: FileText, roles: ['admin', 'librarian'] },
              { id: 'settings', label: 'Library Settings', icon: Settings, roles: ['admin', 'librarian'] }
            ].filter(tab => tab.roles.includes(user?.role || 'guest')).map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setCurrentPage(1);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  activeTab === tab.id 
                    ? `bg-slate-900 text-white dark:bg-white dark:text-slate-950`
                    : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800'
                }`}
              >
                <tab.icon className="w-4 h-4 shrink-0" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Quick User Identity Panel */}
          {user ? (
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm text-center">
              <img
                src={user.profilePhoto || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
                alt={user.fullName}
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover mx-auto border border-slate-200 dark:border-slate-700 mb-2"
              />
              <h4 className="text-xs font-extrabold text-gray-900 dark:text-white">{user.fullName}</h4>
              <p className="text-[10px] text-gray-500 font-mono tracking-wider uppercase mt-0.5">{user.role}</p>
              {user.role === 'student' && (
                <div className="mt-3 pt-3 border-t border-gray-100 dark:border-slate-800 flex justify-between text-[10px] text-slate-500">
                  <div>
                    <span className="block font-bold text-slate-800 dark:text-slate-200">{studentIssues.filter(i => i.status === 'issued' || i.status === 'overdue').length}</span>
                    <span>Loans</span>
                  </div>
                  <div className="w-[1px] bg-slate-200 dark:bg-slate-800"></div>
                  <div>
                    <span className="block font-bold text-rose-500">₹{studentFines.filter(f => !f.paid).reduce((sum, f) => sum + f.amount, 0)}</span>
                    <span>Fine</span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
              <h4 className="text-xs font-bold text-gray-800 dark:text-gray-200 mb-1">Student Login</h4>
              <p className="text-[11px] text-gray-500 leading-relaxed mb-3">Sign in as a student, librarian, or admin to access catalog search, bookmarks, and digital checkouts.</p>
              <button 
                onClick={() => setActiveTab('login')} 
                className={`w-full py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${accentClass} shadow-sm cursor-pointer`}
              >
                Access Portal
              </button>
            </div>
          )}
        </aside>

        {/* Main Workspace Frame */}
        <main className="flex-1 min-w-0">
          
          {/* TAB 1: HOME LANDING PORTAL */}
          {activeTab === 'home' && (
            <LandingPage
              stats={stats}
              highDemandBooks={books.filter(b => b.isHighDemand).slice(0, 4)}
              onSearch={(query) => {
                setBookSearch(query);
                setActiveTab('books');
              }}
              onViewBook={handleViewBookDetails}
              accentClass={accentClass}
              btnAccentClass={btnAccentClass}
              textAccentClass={textAccentClass}
            />
          )}

          {/* TAB 2: BOOKS CATALOGUE LIST */}
          {activeTab === 'books' && (
            <div className="space-y-6" id="catalog-explorer">
              {/* Toolbar */}
              <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-4 justify-between items-center">
                
                {/* Search input */}
                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search by Title, Author, ISBN..."
                    value={bookSearch}
                    onChange={(e) => {
                      setBookSearch(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full bg-slate-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl py-2 pl-9 pr-4 text-xs dark:text-white"
                  />
                </div>

                {/* Dropdowns & Checkboxes */}
                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-end text-xs">
                  <select
                    value={sortOrder}
                    onChange={(e) => {
                      setSortOrder(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="bg-slate-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl p-2 font-medium"
                  >
                    <option value="Newest">Newest First</option>
                    <option value="Oldest">Oldest First</option>
                    <option value="Most Borrowed">Most Borrowed</option>
                    <option value="Highest Rated">Highest Rated</option>
                  </select>

                  <label className="flex items-center gap-1.5 cursor-pointer font-medium">
                    <input
                      type="checkbox"
                      checked={onlyAvailableFilter}
                      onChange={(e) => {
                        setOnlyAvailableFilter(e.target.checked);
                        setCurrentPage(1);
                      }}
                      className="rounded text-blue-600 focus:ring-0 w-3.5 h-3.5"
                    />
                    Available Copies Only
                  </label>

                  {/* Librarian additions */}
                  {(user?.role === 'librarian' || user?.role === 'admin') && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => setAddBookOpen(true)}
                        className={`flex items-center gap-1 py-2 px-3 text-white bg-gradient-to-r ${btnAccentClass} rounded-xl font-bold`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                        Add Book
                      </button>
                      <button
                        onClick={() => setCsvOpen(true)}
                        className="flex items-center gap-1 py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 rounded-xl font-bold border border-gray-200 dark:border-slate-700"
                      >
                        Import CSV
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Add Book Modular Overlay Modal */}
              {addBookOpen && (
                <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 rounded-2xl shadow-lg space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-50 dark:border-slate-800 pb-3">
                    <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Catalog New Volume</h3>
                    <button onClick={() => setAddBookOpen(false)} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <form onSubmit={handleAddBookSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-1">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Book Title *</label>
                      <input type="text" required value={addTitle} onChange={e => setAddTitle(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Author Name *</label>
                      <input type="text" required value={addAuthor} onChange={e => setAddAuthor(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">ISBN Code</label>
                      <input type="text" value={addIsbn} onChange={e => setAddIsbn(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Category Division</label>
                      <select value={addCategory} onChange={e => setAddCategory(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5">
                        <option value="Computer Science">Computer Science</option>
                        <option value="Physics">Physics</option>
                        <option value="Mathematics">Mathematics</option>
                        <option value="Literature">Literature</option>
                        <option value="Engineering">Engineering</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Total Copies</label>
                      <input type="number" value={addCopies} onChange={e => setAddCopies(Number(e.target.value))} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5" />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Publication Year</label>
                      <input type="number" value={addYear} onChange={e => setAddYear(Number(e.target.value))} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5" />
                    </div>
                    <div className="space-y-1 md:col-span-2">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Cover Image URL</label>
                      <input type="text" value={addCover} placeholder="Unsplash URL or default" onChange={e => setAddCover(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5" />
                    </div>
                    <div className="space-y-1 md:col-span-2">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Brief Book Description</label>
                      <textarea value={addDesc} onChange={e => setAddDesc(e.target.value)} rows={3} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5" />
                    </div>
                    <button type="submit" className={`md:col-span-2 w-full py-3 text-white bg-gradient-to-r ${btnAccentClass} rounded-xl font-bold text-xs`}>
                      Catalog Book Volume
                    </button>
                  </form>
                </div>
              )}

              {/* CSV Import Panel */}
              {csvOpen && (
                <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 rounded-2xl shadow-lg space-y-4">
                  <div className="flex justify-between items-center border-b border-gray-50 dark:border-slate-800 pb-3">
                    <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Bulk CSV Book Import</h3>
                    <button onClick={() => setCsvOpen(false)} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <form onSubmit={handleCsvImport} className="space-y-3 text-xs">
                    <p className="text-slate-500">Provide comma-separated records following format: <code className="font-mono bg-gray-100 dark:bg-slate-800 p-1 rounded">Title,Author,ISBN,Category,TotalCopies</code></p>
                    <textarea
                      required
                      placeholder="e.g.&#10;Introduction to Machine Learning,John Doe,9781119545637,Computer Science,4&#10;Physics of Stars,Jane Smith,9780132350221,Physics,2"
                      value={csvText}
                      onChange={e => setCsvText(e.target.value)}
                      rows={6}
                      className="w-full font-mono bg-slate-50 dark:bg-slate-950 border rounded-xl p-3"
                    />
                    <button type="submit" className={`w-full py-3 text-white bg-gradient-to-r ${btnAccentClass} rounded-xl font-bold text-xs`}>
                      Trigger Bulk Parse & Save
                    </button>
                  </form>
                </div>
              )}

              {/* Two Column categories sidebar + grid */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                
                {/* Categories sidebar */}
                <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm h-fit space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-gray-400 block px-3 mb-2">Subject Divisions</span>
                  {['All', 'Computer Science', 'Physics', 'Mathematics', 'Literature', 'Engineering', 'General'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setCurrentPage(1);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                        selectedCategory === cat 
                          ? `${bgAccentClass} ${textAccentClass}`
                          : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-slate-800/40'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Books Grid */}
                <div className="lg:col-span-3 space-y-6">
                  {currentBooksList.length === 0 ? (
                    <div className="bg-white dark:bg-slate-900 border rounded-2xl p-12 text-center text-sm text-slate-400">
                      No volumes match the selected search or filter criteria.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {currentBooksList.map(book => (
                        <div 
                          key={book.id}
                          onClick={() => handleViewBookDetails(book.id)}
                          className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all group cursor-pointer flex flex-col justify-between h-[360px]"
                        >
                          <div>
                            <div className="relative overflow-hidden rounded-t-2xl aspect-[1.4/1] bg-slate-100 dark:bg-slate-800 border-b border-gray-100 dark:border-slate-800">
                              <img 
                                src={book.coverImage} 
                                alt={book.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                                {book.isHighDemand && (
                                  <span className="bg-amber-500 text-slate-950 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow-sm">
                                    High Demand
                                  </span>
                                )}
                                <span className="bg-slate-900/80 backdrop-blur-md text-white text-[8px] font-bold uppercase px-2 py-0.5 rounded-full shadow-sm">
                                  {book.category}
                                </span>
                              </div>
                            </div>

                            <div className="p-4 space-y-1">
                              <h3 className="font-bold text-gray-900 dark:text-white text-xs line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                                {book.title}
                              </h3>
                              <p className="text-[11px] text-gray-400 dark:text-gray-500 truncate">by {book.author}</p>
                              <p className="text-[11px] text-gray-500 dark:text-gray-400 line-clamp-2 leading-relaxed pt-1.5">
                                {book.description}
                              </p>
                            </div>
                          </div>

                          <div className="p-4 pt-0 border-t border-slate-50 dark:border-slate-800/60 flex items-center justify-between mt-3">
                            <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-400 block">
                              Available: <span className={book.availableCopies > 0 ? "text-emerald-500" : "text-red-500"}>{book.availableCopies} / {book.totalCopies}</span>
                            </span>
                            <span className="text-[10px] font-medium text-indigo-600 dark:text-indigo-400 flex items-center gap-0.5 font-mono">
                              Chapters <ChevronRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Pagination control */}
                  {totalPages > 1 && (
                    <div className="flex justify-center gap-1.5 pt-4">
                      {Array.from({ length: totalPages }).map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => handlePageChange(idx + 1)}
                          className={`w-8 h-8 rounded-xl font-bold text-xs ${
                            currentPage === idx + 1
                              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-950'
                              : 'bg-white dark:bg-slate-900 text-slate-500 border border-gray-200 dark:border-slate-800 hover:bg-gray-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          {idx + 1}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: BOOK DETAILS VIEW */}
          {activeTab === 'detail' && selectedBook && (
            <div className="space-y-6" id="book-detail-page">
              
              {/* Main Info Card */}
              <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 md:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* Cover section */}
                <div className="md:col-span-4 space-y-4 text-center">
                  <div className="aspect-[3/4] bg-slate-100 dark:bg-slate-800 rounded-2xl overflow-hidden shadow-md border border-gray-100 dark:border-slate-800 relative">
                    <img
                      src={selectedBook.coverImage}
                      alt={selectedBook.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    {selectedBook.isHighDemand && (
                      <span className="absolute top-3 left-3 bg-red-500 text-white text-[9px] font-extrabold uppercase px-2.5 py-1 rounded-full shadow">
                        High Demand
                      </span>
                    )}
                  </div>

                  {/* Digital Code Cards */}
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono font-medium">
                    <div className="bg-slate-50 dark:bg-slate-950 p-2 rounded-xl flex flex-col items-center border border-gray-100 dark:border-slate-800">
                      <span className="text-[8px] uppercase tracking-wider text-slate-400">Library QR</span>
                      <span className="font-mono text-slate-600 dark:text-slate-300 truncate w-full mt-1">{selectedBook.id}</span>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-950 p-2 rounded-xl flex flex-col items-center border border-gray-100 dark:border-slate-800">
                      <span className="text-[8px] uppercase tracking-wider text-slate-400">Shelf Locator</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200 mt-1">{selectedBook.shelf || "CS-04"}</span>
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className="md:col-span-8 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded">
                        {selectedBook.category}
                      </span>
                      {selectedBook.availableCopies > 0 ? (
                        <span className="bg-emerald-500/10 text-emerald-600 text-[10px] font-bold px-2.5 py-1 rounded">
                          Available: {selectedBook.availableCopies} Copies
                        </span>
                      ) : (
                        <span className="bg-rose-500/10 text-rose-600 text-[10px] font-bold px-2.5 py-1 rounded">
                          Out of Stock (Reservations Open)
                        </span>
                      )}
                    </div>

                    <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
                      {selectedBook.title}
                    </h2>
                    {selectedBook.subtitle && (
                      <p className="text-sm text-slate-500 dark:text-slate-400 italic mt-0.5">{selectedBook.subtitle}</p>
                    )}
                    <p className="text-xs text-slate-600 dark:text-slate-300">by <span className="font-bold text-slate-800 dark:text-slate-100">{selectedBook.author}</span></p>

                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed pt-2">
                      {selectedBook.description}
                    </p>

                    {/* Specifications Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 pt-4 text-[11px]">
                      <div className="bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-xl border">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-semibold">Publisher</span>
                        <span className="font-medium text-slate-800 dark:text-slate-200 block truncate">{selectedBook.publisher}</span>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-xl border">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-semibold">ISBN</span>
                        <span className="font-mono text-slate-800 dark:text-slate-200 block">{selectedBook.isbn}</span>
                      </div>
                      <div className="bg-slate-50 dark:bg-slate-950/40 p-2.5 rounded-xl border">
                        <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-semibold">Catalog Coordinates</span>
                        <span className="font-medium text-slate-800 dark:text-slate-200 block">Rack {selectedBook.rack} | Floor {selectedBook.floor}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Area */}
                  <div className="border-t border-gray-100 dark:border-slate-800 pt-5 flex flex-wrap gap-3">
                    {/* Student Reservation action */}
                    {user?.role === 'student' && (
                      <button
                        onClick={() => handleReserveBook(selectedBook.id)}
                        className={`flex-1 min-w-[150px] py-3 text-white bg-gradient-to-r ${btnAccentClass} rounded-xl font-bold text-xs flex items-center justify-center gap-2`}
                      >
                        <Bookmark className="w-4 h-4" />
                        Place Reservation Queue
                      </button>
                    )}

                    {/* Bookmark to Saved */}
                    {user?.role === 'student' && (
                      <button
                        onClick={() => toggleWishlist(selectedBook.id)}
                        className={`py-3 px-4 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 ${
                          wishlist.includes(selectedBook.id)
                            ? 'bg-amber-500/10 border-amber-500/20 text-amber-600'
                            : 'bg-white dark:bg-slate-900 border-gray-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                        {wishlist.includes(selectedBook.id) ? "Saved in Wishlist" : "Add to Wishlist"}
                      </button>
                    )}

                    <button
                      onClick={() => setActiveTab('books')}
                      className="py-3 px-4 rounded-xl border border-gray-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-bold text-xs hover:bg-gray-50 dark:hover:bg-slate-800/40"
                    >
                      Back to Catalog
                    </button>
                  </div>
                </div>
              </div>

              {/* AI Reviews Summary bento-block */}
              <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex justify-between items-center pb-2 border-b border-gray-50 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-500" />
                    <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Lumina AI Consolidated Reviews Summary</h3>
                  </div>
                  <button
                    onClick={handleAiSummarizeReviews}
                    disabled={aiSummaryLoading}
                    className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
                  >
                    {aiSummaryLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                    Summarize Student Consensus
                  </button>
                </div>

                {aiReviewSummary ? (
                  <p className="text-xs text-indigo-900 dark:text-indigo-200 leading-relaxed bg-indigo-500/5 p-4 rounded-2xl border border-indigo-500/10">
                    {aiReviewSummary}
                  </p>
                ) : (
                  <p className="text-xs text-slate-400">Consolidated reviews provide a macro look at academic sentiment. Click summarize to trigger Lumina's parsing.</p>
                )}
              </div>

              {/* Reviews & Submission Area */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Historical reviews list */}
                <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Student Reviews ({bookReviews.length})</h3>
                  
                  {bookReviews.length === 0 ? (
                    <p className="text-xs text-slate-400 text-center py-6">No peer reviews listed for this volume yet.</p>
                  ) : (
                    <div className="space-y-4 divide-y divide-gray-50 dark:divide-slate-800/40">
                      {bookReviews.map(r => (
                        <div key={r.id} className="pt-4 first:pt-0 space-y-1.5 text-xs">
                          <div className="flex justify-between items-center">
                            <div>
                              <span className="font-bold text-slate-800 dark:text-slate-200 block">{r.username}</span>
                              <span className="text-[10px] text-slate-400 font-mono">{r.date}</span>
                            </div>
                            <div className="flex gap-0.5">
                              {Array.from({ length: r.rating }).map((_, idx) => (
                                <Star key={idx} className="w-3 h-3 text-amber-400 fill-amber-400" />
                              ))}
                            </div>
                          </div>
                          <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{r.comment}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Submit New Review Form */}
                <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm h-fit space-y-4">
                  <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Leave a Review</h3>
                  
                  <form onSubmit={handleAddReview} className="space-y-3.5 text-xs">
                    <div className="space-y-1">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Score Rating</label>
                      <select 
                        value={newRating} 
                        onChange={e => setNewRating(Number(e.target.value))}
                        className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5 font-bold"
                      >
                        <option value={5}>⭐⭐⭐⭐⭐ (5 / 5)</option>
                        <option value={4}>⭐⭐⭐⭐ (4 / 5)</option>
                        <option value={3}>⭐⭐⭐ (3 / 5)</option>
                        <option value={2}>⭐⭐ (2 / 5)</option>
                        <option value={1}>⭐ (1 / 5)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Your Comments</label>
                      <textarea
                        required
                        placeholder="Write constructive, helpful feedback about clarity, textbook layout or reference value..."
                        value={newReviewComment}
                        onChange={e => setNewReviewComment(e.target.value)}
                        rows={3.5}
                        className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5"
                      />
                    </div>

                    <button type="submit" className={`w-full py-2.5 text-white bg-gradient-to-r ${btnAccentClass} rounded-xl font-bold text-xs`}>
                      Publish Review
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: STUDENT PORTAL / WALLET */}
          {activeTab === 'portal' && user && (
            <div className="space-y-8" id="student-portal-desk">
              
              {/* Active borrowing cards */}
              <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Active Book Loans</h3>
                
                {studentIssues.filter(i => i.status === 'issued' || i.status === 'overdue').length === 0 ? (
                  <p className="text-xs text-slate-400 py-4">No books currently borrowed.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {studentIssues.filter(i => i.status === 'issued' || i.status === 'overdue').map(issue => (
                      <div key={issue.id} className="border border-gray-100 dark:border-slate-800 rounded-2xl p-4 flex flex-col justify-between text-xs space-y-3 shadow-sm">
                        <div className="space-y-1.5">
                          <div className="flex justify-between items-start">
                            <h4 className="font-bold text-slate-900 dark:text-white pr-2 leading-tight">{issue.bookTitle}</h4>
                            <span className={`px-2.5 py-0.5 rounded font-mono text-[9px] font-bold uppercase ${issue.status === 'overdue' ? 'bg-rose-500/10 text-rose-500' : 'bg-blue-500/10 text-blue-500'}`}>
                              {issue.status}
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-[10px] font-mono pt-1 text-slate-500">
                            <span>Issue: {issue.issueDate}</span>
                            <span>Due: {issue.dueDate}</span>
                          </div>
                        </div>

                        {issue.status === 'overdue' && (
                          <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] font-bold p-2.5 rounded-xl flex items-center gap-1.5">
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Overdue charges accruing: ₹{issue.fineAmount} pending
                          </div>
                        )}

                        <div className="flex gap-2 border-t pt-3 border-gray-50 dark:border-slate-800/40">
                          <button
                            onClick={() => handleRenewBook(issue.id)}
                            className="flex-1 py-2 text-xs font-bold rounded-lg border border-gray-200 text-slate-600 hover:bg-slate-50 flex items-center justify-center gap-1"
                          >
                            Renew ({issue.renewalCount}/4)
                          </button>
                          <button
                            onClick={() => handleReturnBook(issue.id)}
                            className="flex-1 py-2 text-xs font-bold rounded-lg text-white bg-slate-900 hover:opacity-90 flex items-center justify-center gap-1"
                          >
                            Return Book
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Fines and Wishlist Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Fine clearance panel */}
                <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Unpaid Fine Registry</h3>
                  
                  {studentFines.filter(f => !f.paid).length === 0 ? (
                    <p className="text-xs text-slate-400 py-4">No pending late fees. Excellent account discipline!</p>
                  ) : (
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {studentFines.filter(f => !f.paid).map(fine => (
                        <div key={fine.id} className="p-3.5 bg-rose-500/5 rounded-2xl border border-rose-500/15 flex justify-between items-center text-xs">
                          <div>
                            <span className="font-bold text-slate-800 dark:text-slate-200 block truncate max-w-[200px]">{fine.bookTitle}</span>
                            <span className="text-[10px] text-slate-400 font-mono">Date added: {fine.dateAdded}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-bold text-rose-500 text-sm font-mono">₹{fine.amount}</span>
                            <button
                              onClick={() => handlePayFine(fine.id)}
                              className="px-3.5 py-1.5 text-[10px] font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:opacity-90 rounded-lg shadow-sm shrink-0"
                            >
                              Pay UPI
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Wishlist panel */}
                <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                  <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Saved Wishlist ({wishlist.length})</h3>
                  
                  {wishlist.length === 0 ? (
                    <p className="text-xs text-slate-400 py-4">No saved books. Browse the catalog to add items.</p>
                  ) : (
                    <div className="space-y-3 max-h-60 overflow-y-auto">
                      {books.filter(b => wishlist.includes(b.id)).map(book => (
                        <div key={book.id} className="p-3.5 bg-slate-50 dark:bg-slate-950/40 rounded-2xl border border-gray-100 dark:border-slate-800 flex justify-between items-center text-xs">
                          <div onClick={() => handleViewBookDetails(book.id)} className="cursor-pointer flex-1 min-w-0 pr-2">
                            <span className="font-bold text-slate-800 dark:text-slate-200 block truncate">{book.title}</span>
                            <span className="text-[10px] text-slate-400 block truncate">by {book.author}</span>
                          </div>
                          <button
                            onClick={() => toggleWishlist(book.id)}
                            className="p-2 text-slate-400 hover:text-red-500 transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4.1: BORROW HISTORY */}
          {activeTab === 'borrowHistory' && user && (
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-50 dark:border-slate-800/60">
                <Clock className="w-5 h-5 text-indigo-500" />
                <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Borrowing History Log</h3>
              </div>
              {studentIssues.length === 0 ? (
                <p className="text-xs text-slate-400 py-4">No borrow history recorded yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-500 dark:text-slate-400">
                    <thead className="text-[10px] uppercase bg-slate-50 dark:bg-slate-950 text-slate-400 font-mono">
                      <tr>
                        <th className="px-4 py-3">Book Title</th>
                        <th className="px-4 py-3">Book ID / ISBN</th>
                        <th className="px-4 py-3">Issue Date</th>
                        <th className="px-4 py-3">Return/Due Date</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-slate-800">
                      {studentIssues.map(issue => (
                        <tr key={issue.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                          <td className="px-4 py-3.5 font-semibold text-slate-900 dark:text-white">{issue.bookTitle}</td>
                          <td className="px-4 py-3.5 font-mono">{issue.bookId || 'N/A'}</td>
                          <td className="px-4 py-3.5 font-mono">{issue.issueDate}</td>
                          <td className="px-4 py-3.5 font-mono">{issue.returnDate || issue.dueDate}</td>
                          <td className="px-4 py-3.5">
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                              issue.status === 'returned' ? 'bg-emerald-500/10 text-emerald-500' :
                              issue.status === 'overdue' ? 'bg-rose-500/10 text-rose-500' :
                              'bg-blue-500/10 text-blue-500'
                            }`}>
                              {issue.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 4.2: STUDENT PROFILE VIEW */}
          {activeTab === 'profile' && user && (
            <div className="space-y-8" id="student-profile-desk">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5">
                  <DigitalIDCard student={user} accentClass={accentClass} />
                </div>
                <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm text-xs leading-relaxed grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2 pb-2 border-b border-gray-50 dark:border-slate-800/60">
                    <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Membership Registry</h3>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase text-[10px]">Library Card ID</span>
                    <span className="font-mono text-slate-900 dark:text-white text-sm font-bold">{user.libraryId || "LIB-2026-9481"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase text-[10px]">Academic Department</span>
                    <span className="text-slate-900 dark:text-white font-medium">{user.department}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase text-[10px]">Registrar Roll Number</span>
                    <span className="font-mono text-slate-900 dark:text-white font-medium">{user.rollNumber}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold uppercase text-[10px]">Membership Expiry Date</span>
                    <span className="font-mono text-slate-900 dark:text-white font-semibold text-amber-600">{user.membershipExpiry || "2027-12-31"}</span>
                  </div>
                  <div className="md:col-span-2 pt-2 border-t border-gray-50 dark:border-slate-800/40">
                    <span className="text-slate-400 block font-semibold uppercase text-[10px] mb-1">Scholar Achievements</span>
                    <div className="flex flex-wrap gap-1.5">
                      {user.achievements?.length ? user.achievements.map((ach, idx) => (
                        <span key={idx} className="bg-amber-500/10 text-amber-600 text-[10px] font-bold px-2.5 py-1 rounded">
                          🏅 {ach}
                        </span>
                      )) : (
                        <span className="text-slate-400 italic text-[11px]">No custom badges logged. Read books and write reviews to earn badges!</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4.3: CONTACT DESK VIEW */}
          {activeTab === 'contact' && (
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
              <div className="md:col-span-5 space-y-4 text-xs leading-relaxed">
                <div className="flex items-center gap-2 pb-2 border-b border-gray-50 dark:border-slate-800/60">
                  <HelpCircle className="w-5 h-5 text-indigo-500" />
                  <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Library Desk Coordinates</h3>
                </div>
                <div className="space-y-3.5 text-slate-500 dark:text-slate-400">
                  <p>Our designated student helpdesk is ready to resolve library card blocks, overdue charges, or physical book reservation inquiries.</p>
                  <div className="space-y-2">
                    <p className="flex items-center gap-2">
                      <span className="font-bold text-slate-700 dark:text-slate-300 w-16 uppercase">Location:</span>
                      <span>Block C, Sector-12, New Delhi, 110016</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="font-bold text-slate-700 dark:text-slate-300 w-16 uppercase">Phone:</span>
                      <span>+91-11-23456789</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="font-bold text-slate-700 dark:text-slate-300 w-16 uppercase">Email:</span>
                      <span>library@studentportal.edu</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="font-bold text-slate-700 dark:text-slate-300 w-16 uppercase">Hours:</span>
                      <span>Mon - Sat, 08:00 AM - 10:00 PM</span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="md:col-span-7 bg-slate-50 dark:bg-slate-950 p-6 rounded-2xl border border-gray-100 dark:border-slate-850/60 space-y-4">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">Send an Inquiry Message</h4>
                <form onSubmit={(e) => { e.preventDefault(); showToast("Inquiry sent successfully to the central desk!", "success"); }} className="space-y-3 text-xs">
                  <div className="space-y-1">
                    <label className="font-semibold block text-slate-600 dark:text-slate-400">Your Full Name</label>
                    <input type="text" required placeholder="e.g. Ramesh Gupta" className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-2.5 focus:outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold block text-slate-600 dark:text-slate-400">Message Description</label>
                    <textarea rows={3} required placeholder="State your inquiry or renewal request..." className="w-full bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl p-2.5 focus:outline-none"></textarea>
                  </div>
                  <button type="submit" className={`w-full py-2.5 text-white bg-indigo-600 hover:bg-indigo-700 font-bold rounded-xl cursor-pointer`}>
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 5: LIBRARIAN / ADMIN DASHBOARD */}
          {activeTab === 'dashboard' && (user?.role === 'admin' || user?.role === 'librarian') && (
            <div className="space-y-8" id="librarian-admin-control-desk">
              
              {/* Counter panels */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: "Active Overdue Books", val: stats.overdueBooks, icon: AlertTriangle, color: "text-rose-500", bg: "bg-rose-500/10" },
                  { label: "Pending Fine Reserves", val: `₹${stats.pendingFine}`, icon: IndianRupee, color: "text-amber-500", bg: "bg-amber-500/10" },
                  { label: "Today's Return Count", val: stats.todayReturns, icon: RotateCcw, color: "text-emerald-500", bg: "bg-emerald-500/10" },
                  { label: "Active Reservations", val: stats.reservedBooks, icon: Bookmark, color: "text-blue-500", bg: "bg-blue-500/10" }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                    <div className={`p-2.5 rounded-xl ${item.bg} ${item.color} shrink-0`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="block text-xl font-bold text-slate-900 dark:text-white leading-tight">{item.val}</span>
                      <span className="text-[10px] text-slate-400 font-semibold uppercase block leading-snug">{item.label}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recharts Graphical Telemetry */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Area issue line graph */}
                <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">Monthly Circulation Trends</h3>
                  <div className="h-64 text-xs font-sans">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={monthlyIssuesData}>
                        <defs>
                          <linearGradient id="colorIssues" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                          </linearGradient>
                          <linearGradient id="colorReturns" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                            <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9"/>
                        <XAxis dataKey="name" stroke="#94a3b8"/>
                        <YAxis stroke="#94a3b8"/>
                        <Tooltip />
                        <Area type="monotone" dataKey="Issues" stroke="#3b82f6" fillOpacity={1} fill="url(#colorIssues)" strokeWidth={2} />
                        <Area type="monotone" dataKey="Returns" stroke="#10b981" fillOpacity={1} fill="url(#colorReturns)" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Pie Chart categories */}
                <div className="lg:col-span-5 bg-white dark:bg-slate-900 p-5 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm flex flex-col justify-between">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">Library Stock Category Share</h3>
                  <div className="h-48 text-xs font-sans">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={categoryShareData}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {categoryShareData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex flex-wrap gap-2 justify-center text-[9px] font-mono">
                    {categoryShareData.map((entry, index) => (
                      <span key={index} className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                        {entry.name} ({entry.value})
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Workstation Row */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Active Book Issue Desk */}
                <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-gray-50 dark:border-slate-800/60">
                    <Landmark className="w-5 h-5 text-indigo-500" />
                    <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Book Issue Counter Workstation</h3>
                  </div>

                  <form onSubmit={handleIssueBook} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Student Roll Number / Library Card ID</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. 2201CS35 or LIB-2026-9481" 
                        value={issueStudentRoll} 
                        onChange={e => setIssueStudentRoll(e.target.value)} 
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl p-3" 
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Book ISBN / Library Book ID</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. B002 or 9780132350884" 
                        value={issueBookId} 
                        onChange={e => setIssueBookId(e.target.value)} 
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl p-3" 
                      />
                    </div>
                    <button type="submit" className={`w-full py-3 text-white bg-gradient-to-r ${btnAccentClass} rounded-xl font-bold text-xs`}>
                      Confirm Borrow & Register Loan
                    </button>
                  </form>
                </div>

                {/* Physical Visitor Logger */}
                <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-6 rounded-3xl border border-gray-200 dark:border-slate-800 shadow-sm space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-gray-50 dark:border-slate-800/60">
                    <Users className="w-5 h-5 text-emerald-500" />
                    <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Physical Daily Visitor Registrar</h3>
                  </div>

                  <form onSubmit={handleLogVisitor} className="space-y-4 text-xs">
                    <div className="space-y-1">
                      <label className="font-semibold block text-slate-600 dark:text-slate-400">Visitor Full Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="e.g. Dr. Ramesh Gupta" 
                        value={visitorName} 
                        onChange={e => setVisitorName(e.target.value)} 
                        className="w-full bg-slate-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl p-3" 
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="font-semibold block text-slate-600 dark:text-slate-400">Branch/Dept</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Mechanical" 
                          value={visitorDept} 
                          onChange={e => setVisitorDept(e.target.value)} 
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl p-3" 
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="font-semibold block text-slate-600 dark:text-slate-400">Purpose</label>
                        <input 
                          type="text" 
                          placeholder="e.g. Reference Research" 
                          value={visitorPurpose} 
                          onChange={e => setVisitorPurpose(e.target.value)} 
                          className="w-full bg-slate-50 dark:bg-slate-950 border border-gray-200 dark:border-slate-800 rounded-xl p-3" 
                        />
                      </div>
                    </div>
                    <button type="submit" className="w-full py-3 text-white bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 rounded-xl font-bold text-xs">
                      Log Visitor Entry
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: LUMINA CHAT AI HUB (Separate Tab for ease of access) */}
          {activeTab === 'AI' && (
            <div className="space-y-6">
              <AIHelper 
                student={user} 
                onViewBook={handleViewBookDetails}
                accentClass={accentClass}
                btnAccentClass={btnAccentClass}
              />
            </div>
          )}

          {/* TAB 7: GAMIFIED LEADERBOARD */}
          {activeTab === 'leaderboard' && (
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-6" id="gamified-leaderboard">
              <div className="text-center space-y-2">
                <div className="p-3 bg-amber-500/10 rounded-full w-fit mx-auto">
                  <Award className="w-8 h-8 text-amber-500 animate-pulse" />
                </div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">Central Library Reading Leaderboard</h2>
                <p className="text-xs text-slate-400">Top scholars listed based on total catalog borrowings and volume reviews</p>
              </div>

              <div className="divide-y divide-gray-100 dark:divide-slate-800 max-w-xl mx-auto">
                {[
                  { rank: 1, name: "Pavan Kumar", dept: "CSE, Year 3", score: "68 borrow actions", trophy: "🥇" },
                  { rank: 2, name: "Neha Sinha", dept: "EE, Year 3", score: "54 borrow actions", trophy: "🥈" },
                  { rank: 3, name: "Ananya Roy", dept: "CSE, Year 4", score: "45 borrow actions", trophy: "🥉" }
                ].map(row => (
                  <div key={row.rank} className="py-4 flex justify-between items-center text-xs">
                    <div className="flex items-center gap-4">
                      <span className="font-mono font-bold text-sm text-slate-400 w-6">{row.trophy}</span>
                      <div>
                        <span className="font-bold text-slate-800 dark:text-slate-200 text-sm block">{row.name}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{row.dept}</span>
                      </div>
                    </div>
                    <span className="font-bold text-indigo-600 dark:text-indigo-400 font-mono">{row.score}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 8: AUDIT TRAIL LOGS */}
          {activeTab === 'logs' && (user?.role === 'admin' || user?.role === 'librarian') && (
            <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4" id="audit-trail-history">
              <div className="flex justify-between items-center pb-2 border-b border-gray-50 dark:border-slate-800">
                <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">System Audit Trail Log</h2>
                <button 
                  onClick={loadGlobalData}
                  className="text-xs text-slate-400 hover:text-indigo-600 flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  Sync Trail
                </button>
              </div>

              <div className="divide-y divide-gray-50 dark:divide-slate-800/40 max-h-[500px] overflow-y-auto">
                {activityLogs.map(log => (
                  <div key={log.id} className="py-3 text-[11px] leading-relaxed flex justify-between items-start">
                    <div>
                      <span className="font-mono text-slate-400">[{log.timestamp.split('T')[0]}]</span>{' '}
                      <span className="font-bold text-slate-800 dark:text-slate-200">@{log.username}</span>{' '}
                      <span className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px] uppercase font-mono font-semibold">{log.action}</span>
                      <p className="text-slate-500 dark:text-slate-400 mt-0.5 pl-12">{log.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 9: SYSTEM SETTINGS & PARAMETERS */}
          {activeTab === 'settings' && (user?.role === 'admin' || user?.role === 'librarian') && (
            <div className="space-y-6" id="system-settings-panel">
              
              {/* Form parameters */}
              <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Operational Parameters Settings</h3>
                
                <form onSubmit={handleUpdateSettings} className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div className="space-y-1">
                    <label className="font-semibold block text-slate-600 dark:text-slate-400">Library Name</label>
                    <input type="text" value={setLibName} onChange={e => setSetLibName(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold block text-slate-600 dark:text-slate-400">Library Email Coordination</label>
                    <input type="email" value={setLibEmail} onChange={e => setSetLibEmail(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold block text-slate-600 dark:text-slate-400">Office Contact Number</label>
                    <input type="text" value={setLibPhone} onChange={e => setSetLibPhone(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold block text-slate-600 dark:text-slate-400">Late Fee Per Overdue Day (₹)</label>
                    <input type="number" value={setFineAmount} onChange={e => setSetFineAmount(Number(e.target.value))} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5 font-bold" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold block text-slate-600 dark:text-slate-400">Max Book Loans Per Student</label>
                    <input type="number" value={setMaxBooks} onChange={e => setSetMaxBooks(Number(e.target.value))} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5 font-bold" />
                  </div>
                  <div className="space-y-1">
                    <label className="font-semibold block text-slate-600 dark:text-slate-400">Borrow Duration (Days)</label>
                    <input type="number" value={setLoanDays} onChange={e => setSetLoanDays(Number(e.target.value))} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5 font-bold" />
                  </div>
                  <div className="space-y-1 md:col-span-2">
                    <label className="font-semibold block text-slate-600 dark:text-slate-400">Library Location Address</label>
                    <input type="text" value={setLibAddress} onChange={e => setSetLibAddress(e.target.value)} className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5" />
                  </div>
                  <button type="submit" className={`md:col-span-2 w-full py-3 text-white bg-gradient-to-r ${btnAccentClass} rounded-xl font-bold text-xs`}>
                    Update Parameters
                  </button>
                </form>
              </div>

              {/* Backup & Recovery panel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Download Backup */}
                <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4 text-xs">
                  <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">JSON Database Backup</h3>
                  <p className="text-slate-500">Generate a comprehensive self-contained copy of users, catalog logs, and issue cards for backup.</p>
                  <a
                    href="/api/backup/download"
                    download="central_library_backup.json"
                    className={`inline-flex items-center gap-1.5 py-3 px-4 text-white bg-gradient-to-r ${btnAccentClass} rounded-xl font-bold`}
                  >
                    <Download className="w-4 h-4" />
                    Download System Backup
                  </a>
                </div>

                {/* Restore Backup */}
                <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4 text-xs">
                  <h3 className="font-bold text-sm text-slate-950 dark:text-white uppercase tracking-wider">Restore Database</h3>
                  <p className="text-slate-500">Paste or load a pre-existing catalog backup JSON string to overwrite database state.</p>
                  
                  <form onSubmit={handleRestoreBackup} className="space-y-3">
                    <textarea
                      required
                      placeholder="Paste JSON payload..."
                      value={restoreJson}
                      onChange={e => setRestoreJson(e.target.value)}
                      rows={3}
                      className="w-full font-mono bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5"
                    />
                    <button type="submit" className="w-full py-2.5 bg-slate-900 text-white dark:bg-white dark:text-slate-950 hover:opacity-90 rounded-xl font-bold">
                      Overwrite Database
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}

          {/* TAB 10: USER SIGN-IN / REGISTER FORM */}
          {activeTab === 'login' && !user && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-4xl mx-auto items-stretch" id="auth-desk-panel">
              
              {/* Login Left section explaining Demo credentials */}
              <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-950 text-white p-6 rounded-3xl border border-slate-800 flex flex-col justify-between relative overflow-hidden">
                <div className={`absolute top-0 right-0 w-32 h-32 rounded-full filter blur-2xl opacity-15 bg-gradient-to-br ${accentClass}`}></div>
                <div className="space-y-4 relative z-10 text-xs">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">Examiner Sandbox Logins</h3>
                  <p className="text-slate-400 leading-relaxed">Single-click the profile anchors below to pre-fill credentials for instant sandbox testing.</p>
                  
                  <div className="space-y-2.5 pt-2">
                    <button 
                      onClick={() => handleQuickLogin('admin')}
                      className="w-full text-left bg-white/10 hover:bg-white/15 p-2.5 rounded-xl border border-white/5 transition-all flex items-center justify-between"
                    >
                      <div>
                        <span className="font-bold block">Dr. Alok Sharma</span>
                        <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400">System Admin</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">admin123</span>
                    </button>

                    <button 
                      onClick={() => handleQuickLogin('librarian')}
                      className="w-full text-left bg-white/10 hover:bg-white/15 p-2.5 rounded-xl border border-white/5 transition-all flex items-center justify-between"
                    >
                      <div>
                        <span className="font-bold block">Mrs. Savitri Devi</span>
                        <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400">Librarian</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">lib123</span>
                    </button>

                    <button 
                      onClick={() => handleQuickLogin('student')}
                      className="w-full text-left bg-white/10 hover:bg-white/15 p-2.5 rounded-xl border border-white/5 transition-all flex items-center justify-between"
                    >
                      <div>
                        <span className="font-bold block">Pavan Kumar</span>
                        <span className="text-[9px] font-mono uppercase tracking-widest text-slate-400">Student Scholar</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400">student123</span>
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-800 text-[10px] text-slate-500">
                  <span>Development Port 3000 Active</span>
                </div>
              </div>

              {/* Login/Registration panel */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                {!isRegistering ? (
                  <StudentLogin
                    onLoginSuccess={handleLoginSuccess}
                    onSwitchToRegister={() => setIsRegistering(true)}
                  />
                ) : (
                  <StudentRegister
                    onRegisterSuccess={handleLoginSuccess}
                    onSwitchToLogin={() => setIsRegistering(false)}
                  />
                )}
              </div>
            </div>
          )}

          {/* Simple Forgot Password modular popover */}
          {forgotPassOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
              <div className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 p-6 rounded-2xl shadow-xl max-w-sm w-full space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <h3 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">Request Password Reset</h3>
                  <button onClick={() => setForgotPassOpen(false)} className="p-1 rounded-full hover:bg-gray-100">
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <form onSubmit={handleForgotPassword} className="space-y-3.5 text-xs">
                  <p className="text-slate-500 leading-relaxed">Enter your registered campus email address and we will mail a safe temporary password token.</p>
                  <input
                    type="email"
                    required
                    placeholder="e.g. pavan@studentportal.edu"
                    value={forgotEmail}
                    onChange={e => setForgotEmail(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-slate-950 border rounded-xl p-2.5 focus:outline-none"
                  />
                  <button type="submit" className={`w-full py-2.5 text-white bg-gradient-to-r ${btnAccentClass} rounded-xl font-bold`}>
                    Email Reset Code
                  </button>
                </form>
              </div>
            </div>
          )}
        </main>
      </div>

      <footer className="border-t border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-6 text-center text-xs text-gray-400 select-none">
        <p>© 2026 SMART LIBRARY MANAGEMENT SYSTEM. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
export { App };
