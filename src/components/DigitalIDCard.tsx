import React from 'react';
import { User } from '../types';
import { ShieldCheck, Award, QrCode } from 'lucide-react';

interface DigitalIDCardProps {
  student: User;
  accentClass: string;
}

export default function DigitalIDCard({ student, accentClass }: DigitalIDCardProps) {
  return (
    <div className="relative w-full max-w-md mx-auto aspect-[1.586/1] bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-2xl shadow-xl overflow-hidden border border-slate-800" id="membership-card">
      {/* Background design elements */}
      <div className={`absolute top-0 right-0 w-48 h-48 rounded-full filter blur-3xl opacity-20 bg-gradient-to-br ${accentClass}`}></div>
      <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full filter blur-2xl opacity-10 bg-slate-400"></div>

      {/* Decorative vertical band */}
      <div className={`absolute left-0 top-0 bottom-0 w-3 bg-gradient-to-b ${accentClass}`}></div>

      <div className="relative h-full flex flex-col justify-between p-6 pl-9">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h2 className="text-sm font-bold tracking-wider text-slate-100">SMART LIBRARY SYSTEM</h2>
            <p className="text-[9px] text-slate-400 uppercase tracking-widest">Digital Library Smartcard</p>
          </div>
          <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-2 py-1 rounded-md border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[9px] font-semibold text-emerald-400 uppercase tracking-wider">Active</span>
          </div>
        </div>

        {/* Middle Details section */}
        <div className="flex gap-4 items-center my-2">
          {/* Student Photo */}
          <div className="relative">
            <img
              src={student.profilePhoto || "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200"}
              alt={student.fullName}
              referrerPolicy="no-referrer"
              className="w-16 h-16 rounded-xl object-cover border-2 border-white/20 shadow-lg"
            />
            {student.achievements && student.achievements.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-slate-950 p-0.5 rounded-full shadow border border-slate-950">
                <Award className="w-3 h-3" />
              </span>
            )}
          </div>

          {/* Text details */}
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-bold truncate text-slate-100">{student.fullName}</h3>
            <p className="text-[10px] text-slate-400 font-mono tracking-wide">{student.rollNumber || "2201CS35"}</p>
            <p className="text-[10px] text-slate-400 truncate mt-0.5">{student.branch || "B.Tech CSE"}</p>
            <p className="text-[10px] text-slate-400">{student.department || "Computer Science"}</p>
          </div>
        </div>

        {/* Footer Codes */}
        <div className="flex justify-between items-end border-t border-slate-800/80 pt-3">
          <div className="flex flex-col gap-1">
            {/* Custom SVG Barcode Generator */}
            <div className="flex flex-col items-center gap-0.5">
              <div className="flex items-center gap-[1px] h-6 bg-white px-1.5 py-0.5 rounded-sm">
                {[1, 3, 1, 2, 4, 1, 3, 2, 1, 2, 3, 1, 4, 2, 1, 2, 3, 1].map((width, idx) => (
                  <div
                    key={idx}
                    className="bg-slate-950"
                    style={{ width: `${width}px`, height: '100%' }}
                  />
                ))}
              </div>
              <span className="text-[7px] text-slate-500 font-mono tracking-wider">
                {student.libraryId || "LIB-2026-9481"}
              </span>
            </div>
          </div>

          {/* QR Code Icon / View */}
          <div className="flex flex-col items-end">
            <div className="p-1 bg-white rounded-md shadow-sm border border-slate-700">
              <QrCode className="w-7 h-7 text-slate-950" />
            </div>
            <span className="text-[7px] text-slate-500 font-mono mt-0.5 uppercase">Scan to Issue</span>
          </div>
        </div>
      </div>
    </div>
  );
}
