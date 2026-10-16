"use client";

import React from "react";
import { HelpCircle, Search, SlidersHorizontal, Moon, Sun, Plus } from "lucide-react";

export type ViewTab = "albums" | "grid" | "timeline" | "location";

interface HeaderNavProps {
  currentTab: ViewTab;
  onTabChange: (tab: ViewTab) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onOpenAdd: () => void;
  onResetFilters: () => void;
  onOpenCloudGuide: () => void;
  onOpenFilterDrawer?: () => void;
}

export default function HeaderNav({
  currentTab,
  onTabChange,
  isDark,
  onToggleDark,
  onOpenAdd,
  onResetFilters,
  onOpenCloudGuide,
  onOpenFilterDrawer,
}: HeaderNavProps) {
  return (
    <header className="glass-panel sticky top-0 z-40 border-b border-[#faeae6]/80 dark:border-slate-800 transition-all shadow-xs">
      <div className="w-full px-3 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between">
        {/* Logo & Title */}
        <div
          className="flex items-center space-x-2.5 sm:space-x-3.5 cursor-pointer select-none"
          onClick={onResetFilters}
        >
          <div className="w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#bc4329] to-[#df816b] flex items-center justify-center text-white shadow-md shadow-[#bc4329]/30 transform hover:scale-105 transition shrink-0">
            <i className="fa-solid fa-heart-pulse text-base sm:text-xl"></i>
          </div>
          <div className="truncate">
            <h1 className="text-base sm:text-xl font-extrabold bg-gradient-to-r from-[#9e351f] to-[#d0593f] bg-clip-text text-transparent truncate">
              Gia Đình & Sự Kiện
            </h1>
            <p className="hidden sm:block text-xs text-slate-500 dark:text-slate-400 font-medium truncate">
              Lưu giữ từng khoảnh khắc & đám cưới dòng họ
            </p>
          </div>
        </div>

        {/* View Modes & Actions */}
        <div className="flex items-center space-x-1.5 sm:space-x-3">
          {/* Mode Switcher Tabs (Desktop only) */}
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

          {/* Mobile Search/Filter Button */}
          {onOpenFilterDrawer && (
            <button
              onClick={onOpenFilterDrawer}
              className="lg:hidden w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 transition"
              title="Tìm kiếm & bộ lọc"
            >
              <Search className="w-4 h-4 text-[#d0593f]" />
            </button>
          )}

          {/* Cloud Deploy Guide (Desktop) */}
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
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 transition shrink-0"
            title="Chuyển đổi giao diện Sáng / Tối"
          >
            {isDark ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-600" />
            )}
          </button>

          {/* Add Memory Button */}
          <button
            onClick={onOpenAdd}
            className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#bc4329] to-[#d0593f] hover:from-[#9e351f] hover:to-[#bc4329] text-white font-semibold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-md shadow-[#bc4329]/25 transition-all transform active:scale-95 text-xs sm:text-sm shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden xs:inline">Thêm Mới</span>
          </button>
        </div>
      </div>
    </header>
  );
}
