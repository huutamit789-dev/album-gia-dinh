"use client";

import React from "react";
import { ViewTab } from "./HeaderNav";

interface MobileBottomNavProps {
  currentTab: ViewTab;
  onTabChange: (tab: ViewTab) => void;
  onOpenFilterDrawer: () => void;
  activeFilterCount: number;
}

export default function MobileBottomNav({
  currentTab,
  onTabChange,
  onOpenFilterDrawer,
  activeFilterCount,
}: MobileBottomNavProps) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#121215]/95 backdrop-blur-xl border-t border-slate-200/90 dark:border-slate-800/90 px-3 py-1.5 shadow-[0_-8px_25px_rgba(0,0,0,0.08)] dark:shadow-[0_-8px_25px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        {/* Tab 1: Albums */}
        <button
          onClick={() => onTabChange("albums")}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
            currentTab === "albums"
              ? "text-[#bc4329] dark:text-[#df816b] font-bold"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
              currentTab === "albums"
                ? "bg-[#faeae6] dark:bg-[#6c291d]/40 shadow-xs"
                : ""
            }`}
          >
            <i className="fa-solid fa-book-bookmark text-base"></i>
          </div>
          <span className="text-[10px] mt-0.5 tracking-tight">Album</span>
        </button>

        {/* Tab 2: Photos Grid */}
        <button
          onClick={() => onTabChange("grid")}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
            currentTab === "grid"
              ? "text-[#bc4329] dark:text-[#df816b] font-bold"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
              currentTab === "grid"
                ? "bg-[#faeae6] dark:bg-[#6c291d]/40 shadow-xs"
                : ""
            }`}
          >
            <i className="fa-solid fa-images text-base"></i>
          </div>
          <span className="text-[10px] mt-0.5 tracking-tight">Ảnh</span>
        </button>

        {/* Tab 3: Timeline */}
        <button
          onClick={() => onTabChange("timeline")}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
            currentTab === "timeline"
              ? "text-[#bc4329] dark:text-[#df816b] font-bold"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
              currentTab === "timeline"
                ? "bg-[#faeae6] dark:bg-[#6c291d]/40 shadow-xs"
                : ""
            }`}
          >
            <i className="fa-solid fa-timeline text-base"></i>
          </div>
          <span className="text-[10px] mt-0.5 tracking-tight">Năm</span>
        </button>

        {/* Tab 4: Location */}
        <button
          onClick={() => onTabChange("location")}
          className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
            currentTab === "location"
              ? "text-[#bc4329] dark:text-[#df816b] font-bold"
              : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
          }`}
        >
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
              currentTab === "location"
                ? "bg-[#faeae6] dark:bg-[#6c291d]/40 shadow-xs"
                : ""
            }`}
          >
            <i className="fa-solid fa-map-location-dot text-base"></i>
          </div>
          <span className="text-[10px] mt-0.5 tracking-tight">Vị trí</span>
        </button>

        {/* Tab 5: Filter Drawer Trigger */}
        <button
          onClick={onOpenFilterDrawer}
          className="flex flex-col items-center justify-center py-1 px-2.5 rounded-xl text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all relative"
        >
          <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-slate-100 dark:bg-slate-800 relative">
            <i className="fa-solid fa-sliders text-base text-[#bc4329] dark:text-[#df816b]"></i>
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#bc4329] text-white text-[9px] font-bold flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-0.5 tracking-tight font-medium">Bộ lọc</span>
        </button>
      </div>
    </div>
  );
}
