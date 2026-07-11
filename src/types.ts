export type UserRole = 'admin' | 'librarian' | 'student';

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  profilePhoto?: string;
  rollNumber?: string;
  registrationNumber?: string;
  libraryId?: string;
  fullName: string;
  gender?: string;
  dob?: string;
  department?: string;
  branch?: string;
  semester?: string;
  section?: string;
  phone?: string;
  address?: string;
  bloodGroup?: string;
  admissionYear?: string;
  membershipStatus?: 'active' | 'expired' | 'suspended';
  membershipExpiry?: string;
  guardianName?: string;
  emergencyContact?: string;
  achievements?: string[];
  qrCode?: string;
  barcode?: string;
  password?: string;
  year?: string;
}

export interface Book {
  id: string;
  bookNumber: string;
  title: string;
  subtitle?: string;
  author: string;
  publisher: string;
  edition?: string;
  isbn: string;
  language?: string;
  category: string;
  subject?: string;
  shelf?: string;
  rack?: string;
  floor?: string;
  year: number;
  pages?: number;
  price?: number;
  condition?: string;
  description: string;
  keywords?: string[];
  availableCopies: number;
  totalCopies: number;
  reservedCopies: number;
  borrowCount: number;
  rating: number;
  reviewsCount: number;
  coverImage?: string;
  qrCode?: string;
  barcode?: string;
  isHighDemand?: boolean;
  status?: string;
}

export interface Issue {
  id: string;
  bookId: string;
  bookTitle: string;
  studentId: string;
  studentName: string;
  issueDate: string;
  dueDate: string;
  expectedReturnDate?: string;
  returnedDate?: string;
  issuedBy: string;
  status: 'issued' | 'returned' | 'overdue';
  fineAmount: number;
  finePaid: boolean;
  conditionOnReturn?: string;
  renewalCount: number;
  remarks?: string;
}

export interface Reservation {
  id: string;
  bookId: string;
  bookTitle: string;
  studentId: string;
  studentName: string;
  reserveDate: string;
  queuePosition: number;
  status: 'pending' | 'assigned' | 'expired';
  expiryDate?: string;
}

export interface Fine {
  id: string;
  issueId: string;
  bookTitle: string;
  studentId: string;
  studentName: string;
  amount: number;
  paid: boolean;
  dateAdded: string;
  datePaid?: string;
  paymentMethod?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'due_tomorrow' | 'overdue' | 'reservation_available' | 'fine' | 'system';
}

export interface Review {
  id: string;
  bookId: string;
  username: string;
  rating: number;
  comment: string;
  likes: number;
  date: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  username: string;
  role: UserRole;
  action: string;
  details: string;
  timestamp: string;
}

export interface Visitor {
  id: string;
  name: string;
  department: string;
  purpose: string;
  timestamp: string;
}

export interface LibrarySettings {
  libraryName: string;
  logoUrl?: string;
  address: string;
  phone: string;
  email: string;
  workingHours: string;
  maxBooksPerStudent: number;
  loanDurationDays: number;
  finePerDayRupees: number;
  renewLimit: number;
}

export interface LibraryStats {
  totalStudents: number;
  totalBooks: number;
  availableBooks: number;
  issuedBooks: number;
  returnedBooks: number;
  reservedBooks: number;
  lostBooks: number;
  overdueBooks: number;
  collectedFine: number;
  pendingFine: number;
  todayVisitors: number;
  todayIssues: number;
  todayReturns: number;
}
