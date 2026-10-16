"use client";

import React, { useState, useEffect, useMemo } from "react";
import HeaderNav from "@/components/HeaderNav";
import Sidebar from "@/components/Sidebar";
import AlbumCard from "@/components/AlbumCard";
import PhotoCardItem from "@/components/PhotoCardItem";
import TimelineView from "@/components/TimelineView";
import AlbumDetailModal from "@/components/AlbumDetailModal";
import PhotoLightboxModal from "@/components/PhotoLightboxModal";
import MemberProfileModal from "@/components/MemberProfileModal";
import AddAlbumPhotoModal from "@/components/AddAlbumPhotoModal";
import CloudGuideModal from "@/components/CloudGuideModal";
import { Album, Photo, FamilyMember } from "@/types/album";
import { DEFAULT_ALBUMS, DEFAULT_MEMBERS } from "@/data/initialData";

export default function Home() {
  const [albums, setAlbums] = useState<Album[]>(DEFAULT_ALBUMS);
  const [members, setMembers] = useState<FamilyMember[]>(DEFAULT_MEMBERS);
  const [loading, setLoading] = useState(true);

  // View state
  const [currentTab, setCurrentTab] = useState<"albums" | "photos" | "timeline">("albums");
  const [currentFilterType, setCurrentFilterType] = useState<"member" | "location" | "search" | null>(null);
  const [currentFilterValue, setCurrentFilterValue] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest">("newest");
  const [isDark, setIsDark] = useState(false);

  // Modals state
  const [activeAlbumDetail, setActiveAlbumDetail] = useState<Album | null>(null);
  const [activeLightboxPhoto, setActiveLightboxPhoto] = useState<Photo | null>(null);
  const [activeMemberModal, setActiveMemberModal] = useState<FamilyMember | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [initialAddAlbumId, setInitialAddAlbumId] = useState<string | number | null>(null);
  const [isCloudGuideOpen, setIsCloudGuideOpen] = useState(false);

  // Fetch initial data
  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/albums");
      const data = await res.json();
      if (data.success) {
        if (data.albums && data.albums.length > 0) setAlbums(data.albums);
        if (data.members && data.members.length > 0) setMembers(data.members);
      }
    } catch (err) {
      console.error("Error loading album data:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Sync dark mode class to html element
  const toggleDarkMode = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    if (nextDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  // Flattened all photos with parent album info
  const allPhotos = useMemo(() => {
    const list: Photo[] = [];
    albums.forEach((alb) => {
      alb.photos.forEach((p) => {
        list.push({
          ...p,
          albumTitle: alb.title,
          albumId: alb.id,
          province: alb.province,
        });
      });
    });
    return list;
  }, [albums]);

  // Filtered Albums and Photos
  const { filteredAlbums, filteredPhotos } = useMemo(() => {
    let albList = [...albums];
    let photoList = [...allPhotos];

    if (currentFilterType === "member" && currentFilterValue) {
      albList = albums.filter((alb) =>
        alb.photos.some((p) => p.people?.includes(currentFilterValue))
      );
      photoList = allPhotos.filter((p) =>
        p.people?.includes(currentFilterValue)
      );
    } else if (currentFilterType === "location" && currentFilterValue) {
      albList = albums.filter((alb) => alb.province === currentFilterValue);
      photoList = allPhotos.filter((p) => p.province === currentFilterValue);
    } else if (currentFilterType === "search" && currentFilterValue) {
      const kw = currentFilterValue.toLowerCase();
      albList = albums.filter(
        (alb) =>
          alb.title.toLowerCase().includes(kw) ||
          alb.description.toLowerCase().includes(kw) ||
          alb.location.toLowerCase().includes(kw) ||
          alb.province.toLowerCase().includes(kw)
      );
      photoList = allPhotos.filter(
        (p) =>
          p.title.toLowerCase().includes(kw) ||
          p.description.toLowerCase().includes(kw) ||
          p.location.toLowerCase().includes(kw)
      );
    }

    // Sort order
    if (sortOrder === "oldest") {
      albList.sort((a, b) => Number(a.year) - Number(b.year));
      photoList.reverse();
    } else {
      albList.sort((a, b) => Number(b.year) - Number(a.year));
    }

    return { filteredAlbums: albList, filteredPhotos: photoList };
  }, [albums, allPhotos, currentFilterType, currentFilterValue, sortOrder]);

  // Filter handlers
  const handleSelectMember = (memberId: string) => {
    setCurrentFilterType("member");
    setCurrentFilterValue(memberId);
    setActiveAlbumDetail(null);
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  const handleSelectLocation = (province: string) => {
    setCurrentFilterType("location");
    setCurrentFilterValue(province);
    setActiveAlbumDetail(null);
    window.scrollTo({ top: 180, behavior: "smooth" });
  };

  const handleSearch = (q: string) => {
    setSearchQuery(q);
    if (q.trim().length > 0) {
      setCurrentFilterType("search");
      setCurrentFilterValue(q.trim());
    } else {
      resetAllFilters();
    }
  };

  const resetAllFilters = () => {
    setCurrentFilterType(null);
    setCurrentFilterValue(null);
    setSearchQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Like Toggle
  const handleToggleLike = async (photoId: string | number) => {
    // Optimistic update
    setAlbums((prev) =>
      prev.map((alb) => ({
        ...alb,
        photos: alb.photos.map((p) => {
          if (String(p.id) === String(photoId)) {
            const nextLiked = !p.liked;
            return {
              ...p,
              liked: nextLiked,
              likes: p.likes + (nextLiked ? 1 : -1),
            };
          }
          return p;
        }),
      }))
    );

    if (activeLightboxPhoto && String(activeLightboxPhoto.id) === String(photoId)) {
      const nextLiked = !activeLightboxPhoto.liked;
      setActiveLightboxPhoto({
        ...activeLightboxPhoto,
        liked: nextLiked,
        likes: activeLightboxPhoto.likes + (nextLiked ? 1 : -1),
      });
    }

    try {
      await fetch("/api/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "toggle_like", photoId }),
      });
    } catch (err) {
      console.warn("Could not sync like to server:", err);
    }
  };

  // Add Album / Photo callbacks
  const handleAlbumCreated = (newAlbum: Album) => {
    setAlbums((prev) => [newAlbum, ...prev]);
  };

  const handlePhotoAdded = (albumId: string | number, newPhoto: Photo) => {
    setAlbums((prev) =>
      prev.map((alb) => {
        if (String(alb.id) === String(albumId)) {
          return {
            ...alb,
            photos: [newPhoto, ...alb.photos],
          };
        }
        return alb;
      })
    );

    // If album detail modal is open for this album, refresh it
    if (activeAlbumDetail && String(activeAlbumDetail.id) === String(albumId)) {
      setActiveAlbumDetail((prev) =>
        prev
          ? {
              ...prev,
              photos: [newPhoto, ...prev.photos],
            }
          : null
      );
    }
  };

  // Active filter title helper
  const activeMemberName = useMemo(() => {
    if (currentFilterType === "member" && currentFilterValue) {
      const m = members.find((item) => item.id === currentFilterValue);
      return m ? m.name : currentFilterValue;
    }
    return "";
  }, [currentFilterType, currentFilterValue, members]);

  // Title and subtitle
  let viewTitle = "Danh Sách Album Sự Kiện";
  let viewSubtitle = "Khám phá các album đám cưới, Tết, du lịch và họp mặt dòng họ";

  if (currentFilterType === "member") {
    viewTitle = `Khoảnh khắc của ${activeMemberName}`;
    viewSubtitle = `Tổng hợp các sự kiện và hình ảnh có sự hiện diện của ${activeMemberName}`;
  } else if (currentFilterType === "location") {
    viewTitle = `Album tại ${currentFilterValue}`;
    viewSubtitle = `Các sự kiện diễn ra ở khu vực này`;
  } else if (currentFilterType === "search") {
    viewTitle = "Kết quả tìm kiếm";
    viewSubtitle = `Tìm thấy ${filteredAlbums.length} album và ${filteredPhotos.length} bức ảnh phù hợp`;
  } else {
    if (currentTab === "photos") {
      viewTitle = "Tất Cả Hình Ảnh Kỷ Niệm";
      viewSubtitle = "Kho lưu trữ toàn bộ ảnh từ các sự kiện trong gia đình";
    } else if (currentTab === "timeline") {
      viewTitle = "Dòng Thời Gian Sự Kiện";
      viewSubtitle = "Theo dõi các dấu mốc qua các năm tháng";
    }
  }

  const isEmpty =
    (currentTab === "albums" && filteredAlbums.length === 0) ||
    (currentTab === "photos" && filteredPhotos.length === 0) ||
    (currentTab === "timeline" && filteredAlbums.length === 0);

  return (
    <div className="min-h-full flex flex-col transition-colors duration-300">
      {/* Top Header */}
      <HeaderNav
        currentTab={currentTab}
        onTabChange={(tab) => setCurrentTab(tab)}
        isDark={isDark}
        onToggleDark={toggleDarkMode}
        onOpenAdd={() => {
          setInitialAddAlbumId(null);
          setIsAddModalOpen(true);
        }}
        onResetFilters={resetAllFilters}
        onOpenCloudGuide={() => setIsCloudGuideOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar */}
        <Sidebar
          members={members}
          albums={albums}
          searchQuery={searchQuery}
          onSearchChange={handleSearch}
          onSelectMember={handleSelectMember}
          onOpenMemberModal={(id) => {
            const m = members.find((item) => item.id === id);
            if (m) setActiveMemberModal(m);
          }}
          onSelectLocation={handleSelectLocation}
          activeFilterType={currentFilterType}
          activeFilterValue={currentFilterValue}
        />

        {/* Right Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Mobile Tab Switcher */}
          <div className="flex md:hidden items-center justify-center bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl mb-6 text-xs font-semibold">
            <button
              onClick={() => setCurrentTab("albums")}
              className={`flex-1 py-2 rounded-lg transition text-center ${
                currentTab === "albums"
                  ? "bg-white dark:bg-slate-700 text-[#bc4329] dark:text-[#df816b] shadow-xs font-semibold"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              Album
            </button>
            <button
              onClick={() => setCurrentTab("photos")}
              className={`flex-1 py-2 rounded-lg transition text-center ${
                currentTab === "photos"
                  ? "bg-white dark:bg-slate-700 text-[#bc4329] dark:text-[#df816b] shadow-xs font-semibold"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              Tất cả ảnh
            </button>
            <button
              onClick={() => setCurrentTab("timeline")}
              className={`flex-1 py-2 rounded-lg transition text-center ${
                currentTab === "timeline"
                  ? "bg-white dark:bg-slate-700 text-[#bc4329] dark:text-[#df816b] shadow-xs font-semibold"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              Thời gian
            </button>
          </div>

          {/* Active Filter Status Banner */}
          {currentFilterType && (
            <div className="bg-[#fdf6f4] dark:bg-[#6c291d]/30 border border-[#f4d5cc] dark:border-[#812e1e]/60 rounded-2xl p-4 mb-6 flex items-center justify-between animate-in fade-in">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#d0593f] text-white flex items-center justify-center font-bold">
                  <i
                    className={`fa-solid ${
                      currentFilterType === "member"
                        ? "fa-user"
                        : currentFilterType === "location"
                        ? "fa-map-location-dot"
                        : "fa-magnifying-glass"
                    }`}
                  ></i>
                </div>
                <div>
                  <p className="text-xs text-[#9e351f] dark:text-[#ebb2a2] font-semibold uppercase tracking-wider">
                    Đang lọc theo
                  </p>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                    {currentFilterType === "member"
                      ? `Nhân vật: ${activeMemberName}`
                      : currentFilterType === "location"
                      ? `Khu vực: ${currentFilterValue}`
                      : `Từ khóa: "${currentFilterValue}"`}
                  </h3>
                </div>
              </div>
              <button
                onClick={resetAllFilters}
                className="text-xs bg-white dark:bg-slate-800 border border-[#f4d5cc] dark:border-slate-700 hover:bg-[#faeae6] text-[#9e351f] dark:text-[#ebb2a2] font-medium px-3 py-1.5 rounded-lg transition shadow-xs flex items-center gap-1.5"
              >
                <i className="fa-solid fa-xmark"></i> Bỏ lọc
              </button>
            </div>
          )}

          {/* Header Title & Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">
                {viewTitle}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {viewSubtitle}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as "newest" | "oldest")}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-sm rounded-xl px-3 py-2 focus:outline-none focus:border-[#d0593f] shadow-xs"
              >
                <option value="newest">Mới nhất trước</option>
                <option value="oldest">Cũ nhất trước</option>
              </select>
            </div>
          </div>

          {/* Main Display Area */}
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center py-16 px-4 glass-panel rounded-3xl text-center my-6">
              <div className="w-20 h-20 bg-[#fdf6f4] dark:bg-[#6c291d]/40 rounded-full flex items-center justify-center text-[#df816b] text-3xl mb-4 shadow-inner">
                <i className="fa-solid fa-face-grimace"></i>
              </div>
              <h3 className="text-lg font-bold text-slate-700 dark:text-slate-200 mb-1">
                Không tìm thấy khoảnh khắc nào
              </h3>
              <p className="text-sm text-slate-400 max-w-sm mb-6">
                Không có dữ liệu khớp với bộ lọc hoặc từ khóa tìm kiếm của bạn.
              </p>
              <button
                onClick={resetAllFilters}
                className="bg-[#bc4329] text-white font-medium px-5 py-2.5 rounded-xl text-sm shadow-md hover:bg-[#9e351f] transition"
              >
                Xem tất cả
              </button>
            </div>
          ) : currentTab === "albums" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAlbums.map((alb) => (
                <AlbumCard
                  key={alb.id}
                  album={alb}
                  onOpenDetail={(a) => setActiveAlbumDetail(a)}
                />
              ))}
            </div>
          ) : currentTab === "photos" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPhotos.map((p) => (
                <PhotoCardItem
                  key={p.id}
                  photo={p}
                  members={members}
                  onOpenLightbox={(photo) => setActiveLightboxPhoto(photo)}
                  onFilterByMember={handleSelectMember}
                />
              ))}
            </div>
          ) : (
            <TimelineView
              albums={filteredAlbums}
              onOpenDetail={(a) => setActiveAlbumDetail(a)}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="glass-panel border-t border-[#faeae6]/80 dark:border-slate-800 py-6 mt-12 text-center text-xs text-slate-400">
        <p>
          Album Kỷ Niệm Gia Đình & Sự Kiện Cao Cấp &copy; 2026. Lưu giữ trọn vẹn yêu thương ❤️
        </p>
      </footer>

      {/* Modals */}
      <AlbumDetailModal
        album={activeAlbumDetail}
        members={members}
        onClose={() => setActiveAlbumDetail(null)}
        onOpenLightbox={(photo) => setActiveLightboxPhoto(photo)}
        onFilterByMember={handleSelectMember}
        onOpenMemberModal={(id) => {
          const m = members.find((item) => item.id === id);
          if (m) setActiveMemberModal(m);
        }}
        onAddPhotoToAlbum={(albumId) => {
          setInitialAddAlbumId(albumId);
          setIsAddModalOpen(true);
        }}
      />

      <PhotoLightboxModal
        photo={activeLightboxPhoto}
        members={members}
        onClose={() => setActiveLightboxPhoto(null)}
        onToggleLike={handleToggleLike}
        onFilterByMember={handleSelectMember}
      />

      <MemberProfileModal
        member={activeMemberModal}
        onClose={() => setActiveMemberModal(null)}
        onFilterByMember={handleSelectMember}
      />

      <AddAlbumPhotoModal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setInitialAddAlbumId(null);
        }}
        albums={albums}
        members={members}
        initialAlbumId={initialAddAlbumId}
        onAlbumCreated={handleAlbumCreated}
        onPhotoAdded={handlePhotoAdded}
      />

      <CloudGuideModal
        isOpen={isCloudGuideOpen}
        onClose={() => setIsCloudGuideOpen(false)}
      />
    </div>
  );
}
