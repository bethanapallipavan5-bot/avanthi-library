import React, { useState } from 'react';
import { User, Mail, Phone, BookOpen, KeyRound, ArrowLeft, Loader2, AlertCircle, CheckCircle } from 'lucide-react';

interface StudentRegisterProps {
  onRegisterSuccess: (user: any) => void;
  onSwitchToLogin: () => void;
}

export const StudentRegister: React.FC<StudentRegisterProps> = ({ onRegisterSuccess, onSwitchToLogin }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    rollNumber: '',
    department: '',
    year: '1st Year',
    email: '',
    phone: '',
    username: '',
    password: '',
    confirmPassword: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    if (!formData.fullName.trim()) return 'Full Name is required.';
    if (!formData.rollNumber.trim()) return 'Roll Number is required.';
    if (!formData.department.trim()) return 'Department is required.';
    if (!formData.email.trim()) return 'Email is required.';
    if (!formData.phone.trim()) return 'Phone Number is required.';
    if (!formData.username.trim()) return 'Username is required.';
    if (!formData.password) return 'Password is required.';
    
    // Email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }

    // Phone regex (simple validation)
    const phoneRegex = /^\+?[\d\s-]{10,15}$/;
    if (!phoneRegex.test(formData.phone.trim().replace(/\s/g, ''))) {
      return 'Please enter a valid phone number (min 10 digits).';
    }

    // Password validation
    if (formData.password.length < 6) {
      return 'Password must be at least 6 characters long.';
    }

    if (formData.password !== formData.confirmPassword) {
      return 'Passwords do not match.';
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');
    setSuccessMsg('');

    try {
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: formData.username.trim(),
          email: formData.email.trim(),
          fullName: formData.fullName.trim(),
          rollNumber: formData.rollNumber.trim(),
          department: formData.department.trim(),
          phone: formData.phone.trim(),
          year: formData.year,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed.');
      }

      setSuccessMsg('Account created successfully! Redirecting...');
      setTimeout(() => {
        onRegisterSuccess(data.user);
      }, 1500);

    } catch (err: any) {
      setError(err.message || 'Failed to complete registration.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="student-register-card" className="w-full max-w-2xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden my-4">
      <div className="p-8">
        <button
          id="back-to-login-btn"
          type="button"
          onClick={onSwitchToLogin}
          className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white text-sm mb-6 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Login</span>
        </button>

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-500/10 rounded-xl mb-4 text-blue-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <h2 id="register-title" className="text-2xl font-bold tracking-tight text-white font-sans">Student Registration</h2>
          <p id="register-desc" className="text-sm text-slate-400 mt-2">
            Create your Student Library Portal account to borrow books, reserve resources, and track history.
          </p>
        </div>

        {error && (
          <div id="register-error" className="flex items-start gap-2.5 p-4 mb-6 bg-red-950/40 border border-red-900/50 text-red-400 text-sm rounded-xl">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {successMsg && (
          <div id="register-success" className="flex items-start gap-2.5 p-4 mb-6 bg-emerald-950/40 border border-emerald-900/50 text-emerald-400 text-sm rounded-xl">
            <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label htmlFor="reg-fullName" className="block text-xs font-semibold tracking-wider uppercase text-slate-400 mb-2">
                Full Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                  <User className="w-4 h-4" />
                </span>
                <input
                  id="reg-fullName"
                  name="fullName"
                  type="text"
                  required
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2.5 pl-11 pr-4 text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500/80 transition-colors"
                  placeholder="e.g. John Doe"
                  value={formData.fullName}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Roll Number */}
            <div>
              <label htmlFor="reg-rollNumber" className="block text-xs font-semibold tracking-wider uppercase text-slate-400 mb-2">
                Roll Number
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                  <User className="w-4 h-4" />
                </span>
                <input
                  id="reg-rollNumber"
                  name="rollNumber"
                  type="text"
                  required
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2.5 pl-11 pr-4 text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500/80 transition-colors"
                  placeholder="e.g. 2201CS35"
                  value={formData.rollNumber}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Department */}
            <div>
              <label htmlFor="reg-department" className="block text-xs font-semibold tracking-wider uppercase text-slate-400 mb-2">
                Department
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                  <BookOpen className="w-4 h-4" />
                </span>
                <input
                  id="reg-department"
                  name="department"
                  type="text"
                  required
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2.5 pl-11 pr-4 text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500/80 transition-colors"
                  placeholder="e.g. Computer Science"
                  value={formData.department}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Academic Year */}
            <div>
              <label htmlFor="reg-year" className="block text-xs font-semibold tracking-wider uppercase text-slate-400 mb-2">
                Academic Year
              </label>
              <select
                id="reg-year"
                name="year"
                className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2.5 px-4 text-sm focus:outline-none focus:border-blue-500/80 transition-colors"
                value={formData.year}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
              </select>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="reg-email" className="block text-xs font-semibold tracking-wider uppercase text-slate-400 mb-2">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                  <Mail className="w-4 h-4" />
                </span>
                <input
                  id="reg-email"
                  name="email"
                  type="email"
                  required
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2.5 pl-11 pr-4 text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500/80 transition-colors"
                  placeholder="john.doe@studentportal.edu"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label htmlFor="reg-phone" className="block text-xs font-semibold tracking-wider uppercase text-slate-400 mb-2">
                Phone Number
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  id="reg-phone"
                  name="phone"
                  type="text"
                  required
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2.5 pl-11 pr-4 text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500/80 transition-colors"
                  placeholder="+91-9999999999"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Username */}
            <div>
              <label htmlFor="reg-username" className="block text-xs font-semibold tracking-wider uppercase text-slate-400 mb-2">
                Username (for Login)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                  <User className="w-4 h-4" />
                </span>
                <input
                  id="reg-username"
                  name="username"
                  type="text"
                  required
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2.5 pl-11 pr-4 text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500/80 transition-colors"
                  placeholder="e.g. johndoe"
                  value={formData.username}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label htmlFor="reg-password" className="block text-xs font-semibold tracking-wider uppercase text-slate-400 mb-2">
                Password (min 6 characters)
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                  <KeyRound className="w-4 h-4" />
                </span>
                <input
                  id="reg-password"
                  name="password"
                  type="password"
                  required
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2.5 pl-11 pr-4 text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500/80 transition-colors"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div className="md:col-span-2">
              <label htmlFor="reg-confirmPassword" className="block text-xs font-semibold tracking-wider uppercase text-slate-400 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                  <KeyRound className="w-4 h-4" />
                </span>
                <input
                  id="reg-confirmPassword"
                  name="confirmPassword"
                  type="password"
                  required
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-2.5 pl-11 pr-4 text-sm placeholder-slate-600 focus:outline-none focus:border-blue-500/80 transition-colors"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>
          </div>

          <button
            id="reg-submit-btn"
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-medium rounded-xl py-3 px-4 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 disabled:shadow-none mt-2 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Creating Student Account...</span>
              </>
            ) : (
              <>
                <span>Register Account</span>
              </>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800 text-center">
          <p className="text-sm text-slate-400">
            Already have an account?{' '}
            <button
              id="switch-to-login-btn-2"
              type="button"
              onClick={onSwitchToLogin}
              className="text-blue-400 hover:text-blue-300 font-medium underline underline-offset-4 cursor-pointer"
            >
              Sign In Instead
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
