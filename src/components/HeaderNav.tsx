"use client";

import React from "react";
import { HelpCircle } from "lucide-react";

export type ViewTab = "albums" | "grid" | "timeline" | "location";

interface HeaderNavProps {
  currentTab: ViewTab;
  onTabChange: (tab: ViewTab) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onOpenAdd: () => void;
  onResetFilters: () => void;
  onOpenCloudGuide: () => void;
}

export default function HeaderNav({
  currentTab,
  onTabChange,
  isDark,
  onToggleDark,
  onOpenAdd,
  onResetFilters,
  onOpenCloudGuide,
}: HeaderNavProps) {
  return (
    <header className="glass-panel sticky top-0 z-40 border-b border-[#faeae6]/80 dark:border-slate-800 transition-all shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo & Title */}
        <div
          className="flex items-center space-x-3.5 cursor-pointer"
          onClick={onResetFilters}
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#bc4329] to-[#df816b] flex items-center justify-center text-white shadow-lg shadow-[#bc4329]/30 transform hover:scale-105 transition">
            <i className="fa-solid fa-heart-pulse text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-extrabold bg-gradient-to-r from-[#9e351f] to-[#d0593f] bg-clip-text text-transparent">
              Gia Đình & Sự Kiện
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Lưu giữ từng khoảnh khắc & đám cưới dòng họ
            </p>
          </div>
        </div>

        {/* View Modes & Actions */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Mode Switcher Tabs */}
          <div className="hidden md:flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold">
            <button
              onClick={() => onTabChange("albums")}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                currentTab === "albums"
                  ? "bg-white dark:bg-slate-700 text-[#bc4329] dark:text-[#df816b] shadow-xs font-semibold"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
              }`}
            >
              <i className="fa-solid fa-book-bookmark"></i> Album Sự Kiện
            </button>
            <button
              onClick={() => onTabChange("grid")}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                currentTab === "grid"
                  ? "bg-white dark:bg-slate-700 text-[#bc4329] dark:text-[#df816b] shadow-xs font-semibold"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
              }`}
            >
              <i className="fa-solid fa-images"></i> Lưới Ảnh
            </button>
            <button
              onClick={() => onTabChange("timeline")}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                currentTab === "timeline"
                  ? "bg-white dark:bg-slate-700 text-[#bc4329] dark:text-[#df816b] shadow-xs font-semibold"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
              }`}
            >
              <i className="fa-solid fa-timeline"></i> Dòng Thời Gian
            </button>
            <button
              onClick={() => onTabChange("location")}
              className={`px-3 py-2 rounded-lg transition-all flex items-center gap-1.5 ${
                currentTab === "location"
                  ? "bg-white dark:bg-slate-700 text-[#bc4329] dark:text-[#df816b] shadow-xs font-semibold"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900"
              }`}
            >
              <i className="fa-solid fa-map-location-dot"></i> Địa Điểm
            </button>
          </div>

          {/* Cloud Deploy Guide */}
          <button
            onClick={onOpenCloudGuide}
            className="hidden lg:flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
            title="Hướng dẫn Deploy Cloud Free"
          >
            <HelpCircle className="w-3.5 h-3.5 text-[#d0593f]" />
            <span>Deploy Free</span>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={onToggleDark}
            className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 transition"
            title="Chuyển đổi giao diện Sáng / Tối"
          >
            <i
              className={`fa-solid ${
                isDark ? "fa-sun text-amber-400" : "fa-moon"
              }`}
            ></i>
          </button>

          {/* Add Memory Button */}
          <button
            onClick={onOpenAdd}
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-[#bc4329] to-[#d0593f] hover:from-[#9e351f] hover:to-[#bc4329] text-white font-semibold px-4 py-2.5 rounded-xl shadow-lg shadow-[#bc4329]/25 transition-all transform active:scale-95 text-sm"
          >
            <i className="fa-solid fa-plus"></i>
            <span className="hidden sm:inline">Thêm Mới</span>
          </button>
        </div>
      </div>
    </header>
  );
}
