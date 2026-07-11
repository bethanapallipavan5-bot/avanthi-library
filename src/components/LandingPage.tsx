import React, { useState } from 'react';
import { Book, LibraryStats } from '../types';
import { 
  Search, BookOpen, Clock, Calendar, ShieldAlert, Users, Award, 
  MapPin, Phone, Mail, ChevronRight, Bookmark, ArrowRight, Play, Star
} from 'lucide-react';

interface LandingPageProps {
  stats: LibraryStats;
  highDemandBooks: Book[];
  onSearch: (query: string) => void;
  onViewBook: (bookId: string) => void;
  accentClass: string;
  btnAccentClass: string;
  textAccentClass: string;
}

const ANNOUNCEMENTS = [
  { id: "A1", date: "July 10, 2026", title: "Extended Semester Timings", text: "In preparation for the mid-semester reviews, library reading rooms will remain open until midnight from July 15 onwards." },
  { id: "A2", date: "July 05, 2026", title: "New AI Engineering Journal Arrivals", text: "We have acquired 40+ new print and digital licenses of key Neural Network and Applied Math papers." },
  { id: "A3", date: "June 28, 2026", title: "Annual Stock Verification", text: "The ground floor reference section will be closed on Sunday, July 12, for our annual catalog reconciliation audit." }
];

const RULES = [
  { title: "Standard Borrowing", desc: "A standard membership permits borrowing up to 4 books simultaneously for 14 calendar days." },
  { title: "Renewal Directives", desc: "Books may be renewed up to 4 consecutive times, provided no other user has reserved it." },
  { title: "Late Fees", desc: "An automatic overdue charge of ₹5/day is applied post maturity of return grace periods." },
  { title: "Quiet Zones", desc: "Silent work is mandatory on floors 1 and 2. Collaborative work is restricted to ground glass hub rooms." }
];

const TESTIMONIALS = [
  { name: "Pavan Kumar", role: "B.Tech CSE, Year 3", text: "Lumina's personalized reading path matching matches exactly what my professors reference in our labs! The digital library smartcard makes checkouts seamless.", stars: 5 },
  { name: "Neha Sinha", role: "B.Tech EE, Year 3", text: "The ability to renew books online, track reservation queues, and settle fines via digital wallets saves so much admin time during busy exam weeks.", stars: 5 }
];

export default function LandingPage({
  stats,
  highDemandBooks,
  onSearch,
  onViewBook,
  accentClass,
  btnAccentClass,
  textAccentClass
}: LandingPageProps) {
  const [searchVal, setSearchVal] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchVal);
  };

  return (
    <div className="space-y-12" id="landing-portal">
      {/* 1. Hero Section with modern styling */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-8 md:p-14 shadow-2xl border border-slate-800">
        <div className={`absolute top-0 right-0 w-96 h-96 rounded-full filter blur-3xl opacity-25 bg-gradient-to-br ${accentClass}`}></div>
        <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full filter blur-3xl opacity-10 bg-indigo-500"></div>

        <div className="relative z-10 max-w-3xl space-y-6">
          <div id="student-portal-badge" className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-xs font-semibold tracking-wider uppercase text-amber-300">
            <Award className="w-3.5 h-3.5 text-amber-300" />
            STUDENT LIBRARY PORTAL
          </div>
          
          <h1 id="landing-hero-heading" className="text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
            Your Digital Library <br/>
            <span className={`bg-gradient-to-r ${accentClass} bg-clip-text text-transparent`}>
              for Learning
            </span>
          </h1>
          
          <p id="landing-hero-desc" className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl">
            Access textbooks, journals, previous question papers, e-books, and digital resources. Search books instantly and manage your borrowing history from one student portal.
          </p>

          {/* Quick Search Form */}
          <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-2 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4.5 h-4.5" />
              <input
                type="text"
                placeholder="Search books, authors, ISBN, keyword indexes..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-xl py-3.5 pl-11 pr-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-slate-400"
              />
            </div>
            <button 
              type="submit" 
              className={`px-6 py-3.5 font-bold rounded-xl text-white bg-gradient-to-r ${btnAccentClass} hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5 shrink-0 text-sm`}
            >
              Search Catalog
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </section>

      {/* 2. Real-time Library Statistics Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="quick-stats">
        {[
          { label: "Total Cataloged Volumes", val: stats.totalBooks, icon: BookOpen, color: "text-blue-500", bg: "bg-blue-500/10" },
          { label: "Currently Checked Out", val: stats.issuedBooks, icon: Clock, color: "text-amber-500", bg: "bg-amber-500/10" },
          { label: "Available Shelved Books", val: stats.availableBooks, icon: Bookmark, color: "text-emerald-500", bg: "bg-emerald-500/10" },
          { label: "Logged Visitors Today", val: stats.todayVisitors || 3, icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" }
        ].map((s, idx) => (
          <div key={idx} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
            <div className={`p-3 rounded-xl ${s.bg} ${s.color} shrink-0`}>
              <s.icon className="w-6 h-6" />
            </div>
            <div>
              <span className="block text-2xl font-bold text-gray-900 dark:text-white">{s.val}</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 font-medium leading-tight">{s.label}</span>
            </div>
          </div>
        ))}
      </section>

      {/* 3. Featured / High Demand Books Auto Scroller */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Trending High-Demand Curriculum</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Auto-updated hourly based on course checkout telemetry</p>
          </div>
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/10 ${textAccentClass}`}>
            Top Borrowed
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4" id="high-demand-books">
          {highDemandBooks.map(book => (
            <div 
              key={book.id}
              onClick={() => onViewBook(book.id)}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-4 shadow-sm hover:shadow-lg transition-all group cursor-pointer flex flex-col justify-between h-[360px]"
            >
              <div>
                <div className="relative overflow-hidden rounded-xl mb-3 aspect-[1.4/1] bg-slate-100 dark:bg-slate-800 border border-slate-100 dark:border-slate-800">
                  <img 
                    src={book.coverImage} 
                    alt={book.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 flex flex-wrap gap-1">
                    <span className="bg-red-500 text-white text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                      High Demand
                    </span>
                    <span className="bg-slate-900/80 backdrop-blur-md text-white text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                      {book.category}
                    </span>
                  </div>
                </div>

                <h3 className="font-bold text-gray-900 dark:text-white text-sm line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                  {book.title}
                </h3>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5 truncate">by {book.author}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 line-clamp-2 leading-relaxed">
                  {book.description}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-slate-50 dark:border-slate-800/60 pt-3 mt-3">
                <div className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{book.rating}</span>
                </div>
                <span className="text-[10px] font-medium text-indigo-600 dark:text-indigo-400 flex items-center gap-0.5 font-mono">
                  Browse Card <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Two Column: Announcements vs. Timings & Rules */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Announcements */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-gray-50 dark:border-slate-800/60">
            <Users className="w-5 h-5 text-indigo-500" />
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">Active Registrar & Announcements</h2>
          </div>
          
          <div className="divide-y divide-gray-50 dark:divide-slate-800/40">
            {ANNOUNCEMENTS.map(a => (
              <div key={a.id} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                <span className="text-[10px] font-mono text-slate-400">{a.date}</span>
                <h3 className="font-bold text-sm text-slate-800 dark:text-slate-200">{a.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{a.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Rules & Timings */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Timings */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl border border-slate-800 shadow-sm relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-32 h-32 rounded-full filter blur-2xl opacity-15 bg-gradient-to-br ${accentClass}`}></div>
            <div className="relative z-10 space-y-3">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-amber-300" />
                <h3 className="font-bold text-sm uppercase tracking-wider text-slate-300">Operational Hours</h3>
              </div>
              <div className="space-y-1.5 font-sans">
                <p className="text-sm font-semibold">Monday - Saturday:</p>
                <p className="text-xs text-slate-300 font-mono">08:00 AM - 10:00 PM</p>
                <p className="text-sm font-semibold pt-1">Sunday:</p>
                <p className="text-xs text-slate-300 font-mono">10:00 AM - 05:00 PM</p>
              </div>
            </div>
          </div>

          {/* Rules Summarized */}
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-gray-50 dark:border-slate-800/60">
              <ShieldAlert className="w-5 h-5 text-red-500" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Key Library Mandates</h2>
            </div>
            
            <div className="space-y-3 text-xs leading-relaxed">
              {RULES.map((r, idx) => (
                <div key={idx} className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700 shrink-0 mt-1.5"></div>
                  <div>
                    <span className="font-bold text-slate-800 dark:text-slate-200 block">{r.title}</span>
                    <span className="text-slate-500 dark:text-slate-400">{r.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Student Testimonials */}
      <section className="bg-slate-50 dark:bg-slate-900/40 p-8 rounded-3xl border border-gray-100/50 dark:border-slate-800 space-y-6">
        <div className="text-center">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Peer Endorsements</h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">What our research students and postgrads say about Lumina Smart system</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col justify-between">
              <p className="text-sm text-gray-600 dark:text-gray-300 italic leading-relaxed">
                "{t.text}"
              </p>
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-50 dark:border-slate-800/40">
                <div>
                  <h4 className="text-sm font-bold text-gray-900 dark:text-white">{t.name}</h4>
                  <p className="text-[10px] text-gray-500 font-mono">{t.role}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Footer / Contacts */}
      <footer className="bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <h3 className="text-base font-bold tracking-tight uppercase text-slate-300">Central Library</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Pioneering digital research curation and access paradigms for computer science, engineering sciences, and core mathematical theory.
          </p>
          <div className="flex gap-4 pt-2">
            <span className="text-xs text-slate-500">Facebook</span>
            <span className="text-xs text-slate-500">Twitter</span>
            <span className="text-xs text-slate-500">GitHub</span>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-base font-bold tracking-tight uppercase text-slate-300">Desk Coordinates</h3>
          <div className="space-y-2 text-xs text-slate-400">
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-slate-500 shrink-0" />
              Block C, Sector-12, New Delhi, 110016
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-slate-500 shrink-0" />
              +91-11-23456789
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-slate-500 shrink-0" />
              library@studentportal.edu
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-bold tracking-tight uppercase text-slate-300">Self-Service Desk</h3>
          <p className="text-xs text-slate-400">
            Forgot password? Request a temporary reset pin from your designated department block librarian directly.
          </p>
        </div>
      </footer>
    </div>
  );
}
