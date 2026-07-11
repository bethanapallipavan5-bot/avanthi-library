import React, { useState } from 'react';
import { User, Notification } from '../types';
import { 
  Bell, LogOut, User as UserIcon, BookOpen, Clock, 
  Menu, X, Sparkles, Settings, Calendar, ShieldAlert 
} from 'lucide-react';
import ThemeSelector from './ThemeSelector';

interface HeaderProps {
  user: User | null;
  notifications: Notification[];
  onMarkNotificationRead: (id: string) => void;
  onLogout: () => void;
  onNavigateToTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  accentColor: 'blue' | 'green' | 'purple';
  setAccentColor: (color: 'blue' | 'green' | 'purple') => void;
  accentClass: string;
}

export default function Header({
  user,
  notifications,
  onMarkNotificationRead,
  onLogout,
  onNavigateToTab,
  darkMode,
  setDarkMode,
  accentColor,
  setAccentColor,
  accentClass
}: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800" id="main-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        
        {/* Brand Logo & Name */}
        <div 
          onClick={() => onNavigateToTab('home')}
          className="flex items-center gap-2.5 cursor-pointer select-none"
        >
          <div className={`p-2 rounded-xl bg-gradient-to-br ${accentClass} text-white shadow-md`}>
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xs sm:text-sm font-sans font-extrabold tracking-tight text-slate-100 uppercase bg-gradient-to-r from-slate-100 via-indigo-100 to-slate-300 bg-clip-text text-transparent leading-none">
              Smart Library Management System
            </h1>
            <p className="text-[9px] uppercase font-mono tracking-widest text-slate-400 mt-1">
              Student Library Portal
            </p>
          </div>
        </div>

        {/* Dynamic Controls Row */}
        <div className="flex items-center gap-3">
          
          {/* Accent Color & Dark Mode Widget */}
          <ThemeSelector
            darkMode={darkMode}
            setDarkMode={setDarkMode}
            accentColor={accentColor}
            setAccentColor={setAccentColor}
          />

          {user ? (
            <div className="flex items-center gap-3">
              {/* Notifications Widget */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-600 dark:text-gray-300 relative"
                  title="Campus Notifications"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white rounded-full text-[8px] font-bold flex items-center justify-center border border-white dark:border-slate-950">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown Panel */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2.5 w-80 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 shadow-xl rounded-2xl overflow-hidden z-50">
                    <div className="p-4 border-b border-gray-100 dark:border-slate-800/60 bg-gray-50/50 dark:bg-slate-950/20 flex justify-between items-center">
                      <h3 className="font-bold text-xs text-gray-700 dark:text-gray-300 uppercase tracking-wider">Campus Alerts</h3>
                      {unreadCount > 0 && (
                        <span className="text-[10px] text-indigo-600 dark:text-indigo-400 font-medium">
                          {unreadCount} unread
                        </span>
                      )}
                    </div>

                    <div className="max-h-72 overflow-y-auto divide-y divide-gray-100 dark:divide-slate-800/40">
                      {notifications.length === 0 ? (
                        <div className="p-6 text-center text-xs text-gray-400">
                          No recent alerts or logs.
                        </div>
                      ) : (
                        notifications.map(notif => (
                          <div 
                            key={notif.id}
                            onClick={() => {
                              onMarkNotificationRead(notif.id);
                              setShowNotifications(false);
                            }}
                            className={`p-3.5 text-xs hover:bg-gray-50 dark:hover:bg-slate-800/40 transition-colors cursor-pointer ${notif.read ? 'opacity-70' : 'bg-slate-500/5'}`}
                          >
                            <div className="flex justify-between items-start mb-0.5">
                              <span className="font-semibold text-gray-800 dark:text-gray-200 block truncate pr-2">
                                {notif.title}
                              </span>
                              {!notif.read && (
                                <span className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0 mt-1"></span>
                              )}
                            </div>
                            <p className="text-gray-500 dark:text-gray-400 text-[11px] leading-relaxed">{notif.message}</p>
                            <span className="text-[9px] text-gray-400 font-mono block mt-1.5">{notif.date}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* User Session Profile Card */}
              <div className="flex items-center gap-2 pl-1 border-l border-gray-200 dark:border-slate-800">
                <img
                  src={user.profilePhoto || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200"}
                  alt={user.fullName}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                />
                <div className="hidden md:block text-left select-none">
                  <span className="block text-xs font-bold text-gray-900 dark:text-white leading-tight">
                    {user.fullName}
                  </span>
                  <span className="text-[9px] uppercase font-mono tracking-widest text-slate-500 block">
                    {user.role}
                  </span>
                </div>

                {/* Logout Button */}
                <button
                  onClick={onLogout}
                  className="p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-950/20 text-gray-500 hover:text-red-500 dark:text-gray-400 dark:hover:text-red-400 transition-all ml-1"
                  title="Logout Session"
                >
                  <LogOut className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>
          ) : (
            /* Login Quick Anchor */
            <button
              onClick={() => onNavigateToTab('login')}
              className={`px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${accentClass} hover:opacity-90 transition-all shadow-sm`}
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
