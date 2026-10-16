"use client";

import React from "react";
import { Image as ImageIcon, UploadCloud, HelpCircle, Sparkles, CloudCheck, HardDrive } from "lucide-react";

interface NavbarProps {
  isCloud: boolean;
  onOpenUpload: () => void;
  onOpenGuide: () => void;
}

export default function Navbar({ isCloud, onOpenUpload, onOpenGuide }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-blue-500/25">
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-lg text-white tracking-tight">PhotoVault</span>
              <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded font-mono">
                100% Free
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              Lưu trữ & chia sẻ ảnh đám mây miễn phí
            </p>
          </div>
        </div>

        {/* Status & Actions */}
        <div className="flex items-center gap-3">
          {/* Storage status button */}
          <button
            onClick={onOpenGuide}
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
              isCloud
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20"
                : "bg-amber-500/10 border-amber-500/30 text-amber-300 hover:bg-amber-500/20"
            }`}
            title="Bấm để xem hướng dẫn cấu hình Cloud Storage"
          >
            <span
              className={`w-2 h-2 rounded-full ${
                isCloud ? "bg-emerald-400 animate-pulse" : "bg-amber-400"
              }`}
            />
            {isCloud ? "☁️ Cloudinary Active (25GB)" : "💾 Local Storage (Bấm kết nối Cloud)"}
          </button>

          {/* Guide Button */}
          <button
            onClick={onOpenGuide}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white bg-slate-900 border border-slate-800 hover:bg-slate-800 transition"
          >
            <HelpCircle className="w-4 h-4 text-blue-400" />
            <span className="hidden sm:inline">Cách Deploy Free</span>
          </button>

          {/* Upload Button */}
          <button
            onClick={onOpenUpload}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-lg shadow-blue-600/25 transition"
          >
            <UploadCloud className="w-4 h-4" />
            <span>Tải ảnh lên</span>
          </button>
        </div>
      </div>
    </header>
  );
}
