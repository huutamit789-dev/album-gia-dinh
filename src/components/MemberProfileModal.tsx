"use client";

import React from "react";
import { FamilyMember } from "@/types/album";

interface MemberProfileModalProps {
  member: FamilyMember | null;
  onClose: () => void;
  onFilterByMember: (memberId: string) => void;
}

export default function MemberProfileModal({
  member,
  onClose,
  onFilterByMember,
}: MemberProfileModalProps) {
  if (!member) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 shadow-2xl relative border border-slate-200 dark:border-slate-800">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 w-8 h-8 rounded-full flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <i className="fa-solid fa-xmark text-lg"></i>
        </button>

        <div className="flex flex-col items-center text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={member.avatar}
            alt={member.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-[#f4d5cc] dark:border-[#812e1e] shadow-md mb-4"
          />
          <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            {member.name}
          </h3>
          <span className="text-xs font-semibold px-3 py-1 bg-[#fdf6f4] dark:bg-[#6c291d]/50 text-[#9e351f] dark:text-[#ebb2a2] rounded-full mt-1 mb-3">
            {member.relation}
          </span>
          <p className="text-xs text-slate-400 mb-4 flex items-center gap-1.5">
            <i className="fa-solid fa-heart text-[#d0593f]"></i>{" "}
            <span>Thông tin: {member.dob}</span>
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 w-full text-left leading-relaxed mb-6">
            {member.bio}
          </p>
          <button
            onClick={() => {
              onClose();
              onFilterByMember(member.id);
            }}
            className="w-full bg-gradient-to-r from-[#bc4329] to-[#d0593f] hover:from-[#9e351f] hover:to-[#bc4329] text-white font-medium py-3 rounded-xl text-sm shadow-lg shadow-[#bc4329]/25 transition flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-images"></i> Xem toàn bộ hình ảnh của {member.name}
          </button>
        </div>
      </div>
    </div>
  );
}
