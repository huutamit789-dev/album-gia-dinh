"use client";

import React from "react";
import { FamilyMember, Album, Photo } from "@/types/album";

interface SidebarProps {
  members: FamilyMember[];
  albums: Album[];
  photos: Photo[];
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectMember: (memberId: string) => void;
  onOpenMemberModal: (memberId: string) => void;
  onSelectLocation: (province: string) => void;
  onSelectEvent: (eventTag: string) => void;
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

export default function Sidebar({
  members,
  albums,
  photos,
  searchQuery,
  onSearchChange,
  onSelectMember,
  onOpenMemberModal,
  onSelectLocation,
  onSelectEvent,
  activeFilterType,
  activeFilterValue,
}: SidebarProps) {
  // Extract unique provinces
  const provinces = Array.from(
    new Set([...albums.map((a) => a.province), ...photos.map((p) => p.province).filter(Boolean)])
  ) as string[];

  return (
    <aside className="w-full lg:w-80 space-y-6 shrink-0">
      {/* Search Bar */}
      <div className="glass-panel p-4 rounded-2xl shadow-sm">
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <i className="fa-solid fa-magnifying-glass text-sm"></i>
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm kiếm kỷ niệm, thành viên, địa điểm..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50/80 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:border-[#d0593f] focus:ring-2 focus:ring-[#d0593f]/20 transition-all text-slate-800 dark:text-slate-100"
          />
        </div>
      </div>

      {/* Family Members Directory Card */}
      <div className="glass-panel p-5 rounded-2xl shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <i className="fa-solid fa-users text-[#d0593f]"></i> Thành Viên & Cô Dâu Chú Rể
          </h2>
          <span className="text-xs px-2 py-0.5 bg-[#fdf6f4] dark:bg-[#6c291d]/40 text-[#9e351f] dark:text-[#ebb2a2] rounded-full font-semibold">
            {members.length} người
          </span>
        </div>

        {/* Members List */}
        <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1">
          {members.map((m) => {
            const isSelected =
              activeFilterType === "member" && activeFilterValue === m.id;
            return (
              <div
                key={m.id}
                onClick={() => onSelectMember(m.id)}
                className={`group flex items-center justify-between p-2 rounded-xl cursor-pointer transition border ${
                  isSelected
                    ? "bg-[#faeae6] dark:bg-slate-800 border-[#ebb2a2] dark:border-[#df816b]"
                    : "hover:bg-[#fdf6f4] dark:hover:bg-slate-800 border-transparent hover:border-[#f4d5cc] dark:hover:border-slate-700"
                }`}
              >
                <div className="flex items-center space-x-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={m.avatar}
                    alt={m.name}
                    className="w-9 h-9 rounded-full object-cover shadow-xs group-hover:scale-105 transition"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover:text-[#bc4329] transition">
                      {m.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-medium">
                      {m.relation}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenMemberModal(m.id);
                  }}
                  className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-[#f4d5cc] text-slate-500 group-hover:text-[#812e1e] flex items-center justify-center transition text-xs"
                  title="Xem thông tin"
                >
                  <i className="fa-solid fa-info"></i>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Locations / Provinces Directory Card */}
      <div className="glass-panel p-5 rounded-2xl shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <i className="fa-solid fa-location-dot text-[#d0593f]"></i> Địa Điểm & Tỉnh Thành
          </h2>
          <span className="text-xs px-2 py-0.5 bg-[#fdf6f4] dark:bg-[#6c291d]/40 text-[#9e351f] dark:text-[#ebb2a2] rounded-full font-semibold">
            {provinces.length} khu vực
          </span>
        </div>

        {/* Locations List */}
        <div className="space-y-1.5 max-h-[240px] overflow-y-auto pr-1">
          {provinces.map((prov) => {
            const count = photos.filter((p) => p.province === prov).length;
            const isActive =
              activeFilterType === "location" && activeFilterValue === prov;
            return (
              <div
                key={prov}
                onClick={() => onSelectLocation(prov)}
                className={`flex items-center justify-between p-2 rounded-xl transition cursor-pointer text-xs font-medium ${
                  isActive
                    ? "bg-[#bc4329] text-white shadow-md"
                    : "bg-slate-50/70 dark:bg-slate-800/70 hover:bg-[#fdf6f4] dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <i className={`fa-solid fa-map-pin ${isActive ? "text-white" : "text-[#d0593f]"}`}></i>
                  {prov}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-400"
                  }`}
                >
                  {count} ảnh
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Event Filters Card ("Sự Kiện Nổi Bật") */}
      <div className="glass-panel p-5 rounded-2xl shadow-sm">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-2">
          <i className="fa-solid fa-filter text-[#d0593f]"></i> Sự Kiện Nổi Bật
        </h2>
        <div className="flex flex-wrap gap-2">
          {EVENT_LIST.map((evt) => {
            const isActive =
              (evt === "Tất cả" && !activeFilterType) ||
              (activeFilterType === "event" && activeFilterValue === evt);
            return (
              <button
                key={evt}
                onClick={() => onSelectEvent(evt)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-xl transition ${
                  isActive
                    ? "bg-[#bc4329] text-white shadow-md shadow-[#bc4329]/25"
                    : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
                }`}
              >
                {evt}
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
