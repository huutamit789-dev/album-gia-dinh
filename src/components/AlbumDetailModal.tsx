"use client";

import React from "react";
import { Album, Photo, FamilyMember } from "@/types/album";
import PhotoCardItem from "./PhotoCardItem";
import { X, Plus, MapPin, Calendar } from "lucide-react";

interface AlbumDetailModalProps {
  album: Album | null;
  members: FamilyMember[];
  onClose: () => void;
  onOpenLightbox: (photo: Photo) => void;
  onFilterByMember: (memberId: string) => void;
  onOpenMemberModal: (memberId: string) => void;
  onAddPhotoToAlbum: (albumId: string | number) => void;
}

export default function AlbumDetailModal({
  album,
  members,
  onClose,
  onOpenLightbox,
  onFilterByMember,
  onOpenMemberModal,
  onAddPhotoToAlbum,
}: AlbumDetailModalProps) {
  if (!album) return null;

  // Collect participating members
  const memberIdsInAlbum = Array.from(
    new Set(album.photos.flatMap((p) => p.people || []))
  );
  const peopleInAlbum = members.filter((m) => memberIdsInAlbum.includes(m.id));

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-2xl sm:rounded-3xl max-w-6xl xl:max-w-7xl w-full max-h-[94vh] sm:max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800 relative">
        {/* Cover Banner Header */}
        <div className="relative h-48 sm:h-72 md:h-80 w-full overflow-hidden bg-slate-950 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={album.cover}
            alt={album.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-4 sm:p-8">
            <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap">
              <span className="bg-[#bc4329] text-white text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
                Năm {album.year}
              </span>
              <span className="bg-white/20 backdrop-blur-md text-white text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
                {album.province}
              </span>
              {album.event && (
                <span className="bg-[#d0593f]/80 backdrop-blur-md text-white text-[10px] sm:text-xs font-bold px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full">
                  {album.event}
                </span>
              )}
            </div>
            <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-white mb-1 sm:mb-2 line-clamp-2">
              {album.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 flex items-center gap-1.5 truncate">
              <MapPin className="w-3.5 h-3.5 text-[#df816b] shrink-0" />
              <span className="truncate">{album.location}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-black/60 hover:bg-black/80 text-white w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition backdrop-blur-sm z-10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Album Body Info */}
        <div className="p-4 sm:p-8 space-y-6 sm:space-y-8 flex-1 bg-white dark:bg-slate-900">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 bg-slate-50 dark:bg-slate-800/60 p-4 sm:p-6 rounded-2xl sm:rounded-3xl border border-slate-100 dark:border-slate-800">
            <div className="flex-1">
              <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5 sm:mb-2">
                Giới thiệu sự kiện
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {album.description}
              </p>
            </div>
            {peopleInAlbum.length > 0 && (
              <div className="shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-200 dark:border-slate-700">
                <h4 className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Thành viên tham gia ({peopleInAlbum.length})
                </h4>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {peopleInAlbum.map((m) => (
                    <div
                      key={m.id}
                      onClick={() => onOpenMemberModal(m.id)}
                      className="flex items-center space-x-1.5 bg-white dark:bg-slate-700 px-2.5 py-1 rounded-xl cursor-pointer hover:bg-[#faeae6] dark:hover:bg-slate-600 transition shadow-2xs text-[11px] sm:text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={m.avatar}
                        alt={m.name}
                        className="w-4 h-4 sm:w-5 sm:h-5 rounded-full object-cover"
                      />
                      <span>{m.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-4 sm:mb-6 gap-3 flex-wrap">
              <h3 className="text-base sm:text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <i className="fa-solid fa-images text-[#d0593f]"></i> Kho ảnh sự kiện (
                {album.photos.length})
              </h3>
              <button
                onClick={() => onAddPhotoToAlbum(album.id)}
                className="text-xs bg-[#bc4329] hover:bg-[#9e351f] text-white font-medium px-3 sm:px-4 py-2 rounded-xl transition flex items-center gap-1.5 shadow-sm active:scale-95"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Thêm ảnh vào album này</span>
              </button>
            </div>

            {album.photos.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6">
                {album.photos.map((p) => (
                  <PhotoCardItem
                    key={p.id}
                    photo={{ ...p, albumTitle: album.title, albumId: album.id }}
                    members={members}
                    onOpenLightbox={onOpenLightbox}
                    onFilterByMember={onFilterByMember}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-slate-400 text-xs sm:text-sm">
                Chưa có ảnh nào trong album này. Hãy bấm &quot;Thêm ảnh vào album này&quot; để tải ảnh lên!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
