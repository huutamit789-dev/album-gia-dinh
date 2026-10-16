"use client";

import React from "react";
import { FamilyMember } from "@/types/album";
import { Sparkles } from "lucide-react";

interface MobileStoriesBarProps {
  members: FamilyMember[];
  selectedMemberId: string | null;
  onSelectMember: (memberId: string) => void;
  onResetMember: () => void;
  onOpenMemberModal: (memberId: string) => void;
}

export default function MobileStoriesBar({
  members,
  selectedMemberId,
  onSelectMember,
  onResetMember,
  onOpenMemberModal,
}: MobileStoriesBarProps) {
  return (
    <div className="lg:hidden w-full mb-6">
      <div className="flex items-center justify-between mb-2.5 px-1">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#d0593f]" /> Thành Viên & Gia Đình
        </h3>
        {selectedMemberId && (
          <button
            onClick={onResetMember}
            className="text-[11px] text-[#bc4329] dark:text-[#df816b] font-semibold hover:underline"
          >
            Hiện tất cả
          </button>
        )}
      </div>

      {/* Horizontal Scrollable Carousel */}
      <div className="flex items-center gap-3.5 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth">
        {/* All Stories Button */}
        <button
          onClick={onResetMember}
          className="flex flex-col items-center shrink-0 group focus:outline-none"
        >
          <div
            className={`w-14 h-14 rounded-full p-0.5 flex items-center justify-center transition-all ${
              !selectedMemberId
                ? "bg-gradient-to-tr from-[#bc4329] via-[#d0593f] to-amber-400 p-[2.5px] shadow-md shadow-[#bc4329]/25 scale-105"
                : "border-2 border-slate-200 dark:border-slate-700 hover:border-slate-400"
            }`}
          >
            <div className="w-full h-full rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-[#bc4329] dark:text-[#df816b] font-bold text-xs">
              <i className="fa-solid fa-users text-sm"></i>
            </div>
          </div>
          <span
            className={`text-[11px] mt-1.5 font-medium truncate max-w-[64px] text-center ${
              !selectedMemberId
                ? "font-bold text-[#bc4329] dark:text-[#df816b]"
                : "text-slate-600 dark:text-slate-300"
            }`}
          >
            Tất cả
          </span>
        </button>

        {/* Member Avatars */}
        {members.map((m) => {
          const isSelected = selectedMemberId === m.id;
          return (
            <div
              key={m.id}
              className="flex flex-col items-center shrink-0 relative group"
            >
              <button
                onClick={() => onSelectMember(m.id)}
                className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
                  isSelected
                    ? "bg-gradient-to-tr from-[#bc4329] via-[#d0593f] to-amber-400 p-[2.5px] shadow-md shadow-[#bc4329]/30 scale-105 ring-2 ring-[#bc4329]/40"
                    : "p-[1.5px] bg-slate-200 dark:bg-slate-700 hover:scale-105"
                }`}
                title={`Lọc ảnh của ${m.name}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={m.avatar}
                  alt={m.name}
                  className="w-full h-full rounded-full object-cover border-2 border-white dark:border-slate-900"
                />
              </button>

              <button
                type="button"
                onClick={() => onSelectMember(m.id)}
                className={`text-[11px] mt-1.5 truncate max-w-[66px] text-center ${
                  isSelected
                    ? "font-bold text-[#bc4329] dark:text-[#df816b]"
                    : "text-slate-600 dark:text-slate-300"
                }`}
              >
                {m.name.split(" ").slice(-2).join(" ")}
              </button>

              {/* Mini info pill */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenMemberModal(m.id);
                }}
                className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-slate-900/80 text-white text-[9px] flex items-center justify-center shadow-xs"
                title="Xem tiểu sử"
              >
                i
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
