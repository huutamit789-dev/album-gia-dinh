"use client";

import React from "react";
import { FamilyMember, Album, Photo } from "@/types/album";
import { X, Search, RotateCcw } from "lucide-react";

interface MobileFilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  members: FamilyMember[];
  albums: Album[];
  photos: Photo[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectMember: (memberId: string) => void;
  onSelectLocation: (province: string) => void;
  onSelectEvent: (eventTag: string) => void;
  onResetFilters: () => void;
  activeFilterType: string | null;
  activeFilterValue: string | null;
}

const EVENT_LIST = [
  "Tất cả",
  "Đám Cưới",
  "Tết Nguyên Đán",
  "Du Lịch",
  "Họp Mặt Gia Tộc",
  "Sinh Nhật",
  "Kỷ Niệm Ngày Cưới",
];

export default function MobileFilterDrawer({
  isOpen,
  onClose,
  members,
  albums,
  photos,
  searchQuery,
  onSearchChange,
  onSelectMember,
  onSelectLocation,
  onSelectEvent,
  onResetFilters,
  activeFilterType,
  activeFilterValue,
}: MobileFilterDrawerProps) {
  if (!isOpen) return null;

  // Extract unique provinces
  const provinces = Array.from(
    new Set([...albums.map((a) => a.province), ...photos.map((p) => p.province).filter(Boolean)])
  ) as string[];

  return (
    <div className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex flex-col justify-end animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-t-3xl max-h-[85vh] flex flex-col shadow-2xl border-t border-slate-200 dark:border-slate-800 animate-in slide-in-from-bottom duration-300">
        {/* Drawer Handle & Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#faeae6] dark:bg-[#6c291d]/40 flex items-center justify-center text-[#bc4329] dark:text-[#df816b]">
              <i className="fa-solid fa-sliders text-sm"></i>
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                Tìm Kiếm & Bộ Lọc
              </h3>
              <p className="text-[11px] text-slate-400">
                Lọc ảnh theo người, chủ đề hoặc địa điểm
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Scrollable Content */}
        <div className="p-4 space-y-5 overflow-y-auto max-h-[calc(85vh-140px)]">
          {/* Search Input */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Từ khóa tìm kiếm
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm tên album, sự kiện, người..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#bc4329] text-slate-800 dark:text-slate-100"
              />
            </div>
          </div>

          {/* Event Filter Chips */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Sự Kiện Nổi Bật
            </label>
            <div className="flex flex-wrap gap-2">
              {EVENT_LIST.map((evt) => {
                const isActive =
                  (evt === "Tất cả" && !activeFilterType) ||
                  (activeFilterType === "event" && activeFilterValue === evt);
                return (
                  <button
                    key={evt}
                    type="button"
                    onClick={() => {
                      onSelectEvent(evt);
                      onClose();
                    }}
                    className={`text-xs font-semibold px-3 py-1.5 rounded-xl transition ${
                      isActive
                        ? "bg-[#bc4329] text-white shadow-md shadow-[#bc4329]/25"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {evt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Location Chips */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Địa Điểm & Tỉnh Thành ({provinces.length})
            </label>
            <div className="flex flex-wrap gap-2">
              {provinces.map((prov) => {
                const isActive =
                  activeFilterType === "location" && activeFilterValue === prov;
                const count = photos.filter((p) => p.province === prov).length;
                return (
                  <button
                    key={prov}
                    type="button"
                    onClick={() => {
                      onSelectLocation(prov);
                      onClose();
                    }}
                    className={`text-xs font-medium px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 ${
                      isActive
                        ? "bg-[#bc4329] text-white shadow-md shadow-[#bc4329]/25"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <i className="fa-solid fa-location-dot text-[10px]"></i>
                    <span>{prov}</span>
                    <span className="opacity-75 text-[10px]">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Members Chips */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Thành Viên ({members.length})
            </label>
            <div className="grid grid-cols-2 gap-2">
              {members.map((m) => {
                const isActive =
                  activeFilterType === "member" && activeFilterValue === m.id;
                return (
                  <div
                    key={m.id}
                    onClick={() => {
                      onSelectMember(m.id);
                      onClose();
                    }}
                    className={`flex items-center space-x-2 p-2 rounded-xl cursor-pointer text-xs transition border ${
                      isActive
                        ? "bg-[#faeae6] dark:bg-[#6c291d]/40 border-[#bc4329] text-[#bc4329] font-bold"
                        : "bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={m.avatar}
                      alt={m.name}
                      className="w-7 h-7 rounded-full object-cover shrink-0"
                    />
                    <div className="truncate">
                      <p className="font-semibold truncate">{m.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{m.relation}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Drawer Actions */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-900/50">
          <button
            type="button"
            onClick={() => {
              onResetFilters();
              onClose();
            }}
            className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-medium text-xs flex items-center justify-center gap-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Xóa bộ lọc</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-[#bc4329] hover:bg-[#9e351f] text-white font-semibold text-xs shadow-md transition"
          >
            Xem kết quả
          </button>
        </div>
      </div>
    </div>
  );
}
