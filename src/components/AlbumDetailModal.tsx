"use client";

import React from "react";
import { Album, Photo, FamilyMember } from "@/types/album";
import PhotoCardItem from "./PhotoCardItem";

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
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-6xl xl:max-w-7xl w-full max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col border border-slate-200 dark:border-slate-800 relative">
        {/* Cover Banner Header */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-950 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={album.cover}
            alt={album.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#bc4329] text-white text-xs font-bold px-3 py-1 rounded-full">
                Năm {album.year}
              </span>
              <span className="bg-white/20 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full">
                {album.province}
              </span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-2">
              {album.title}
            </h2>
            <p className="text-sm text-slate-300 flex items-center gap-2">
              <i className="fa-solid fa-location-dot text-[#df816b]"></i>{" "}
              {album.location}
            </p>
          </div>
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white w-10 h-10 rounded-full flex items-center justify-center transition"
          >
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        {/* Album Body Info */}
        <div className="p-6 sm:p-8 space-y-8 flex-1 bg-white dark:bg-slate-900">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50 dark:bg-slate-800/60 p-6 rounded-3xl border border-slate-100 dark:border-slate-800">
            <div className="flex-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Giới thiệu sự kiện
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {album.description}
              </p>
            </div>
            {peopleInAlbum.length > 0 && (
              <div className="shrink-0">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Thành viên tham gia
                </h4>
                <div className="flex flex-wrap gap-2">
                  {peopleInAlbum.map((m) => (
                    <div
                      key={m.id}
                      onClick={() => onOpenMemberModal(m.id)}
                      className="flex items-center space-x-2 bg-white dark:bg-slate-700 px-3 py-1.5 rounded-xl cursor-pointer hover:bg-[#faeae6] dark:hover:bg-slate-600 transition shadow-xs text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={m.avatar}
                        alt={m.name}
                        className="w-5 h-5 rounded-full object-cover"
                      />
                      <span>{m.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <i className="fa-solid fa-images text-[#d0593f]"></i> Kho ảnh sự kiện (
                {album.photos.length})
              </h3>
              <button
                onClick={() => onAddPhotoToAlbum(album.id)}
                className="text-xs bg-[#bc4329] hover:bg-[#9e351f] text-white font-medium px-4 py-2 rounded-xl transition flex items-center gap-1.5 shadow-sm"
              >
                <i className="fa-solid fa-plus"></i> Thêm ảnh vào album này
              </button>
            </div>

            {album.photos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
              <div className="text-center py-12 text-slate-400 text-sm">
                Chưa có ảnh nào trong album này. Hãy bấm &quot;Thêm ảnh vào album này&quot; để tải ảnh lên!
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
