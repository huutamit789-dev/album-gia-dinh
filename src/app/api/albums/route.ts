import { NextResponse } from "next/server";
import { getAlbums, saveAlbums, getMembers } from "@/lib/albumData";
import { Album, Photo } from "@/types/album";

export async function GET() {
  try {
    const albums = getAlbums();
    const members = getMembers();
    return NextResponse.json({
      success: true,
      albums,
      members,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { action } = body;
    const albums = getAlbums();

    if (action === "create_album") {
      const { title, year, province, location, cover, description } = body;
      const newAlbum: Album = {
        id: Date.now(),
        title,
        year: String(year),
        province,
        location,
        cover,
        description: description || "Album sự kiện kỷ niệm gia đình.",
        photos: [],
      };
      albums.unshift(newAlbum);
      saveAlbums(albums);
      return NextResponse.json({ success: true, album: newAlbum, albums });
    }

    if (action === "add_photo") {
      const { albumId, title, img, location, description, people } = body;
      const targetAlbum = albums.find((a) => String(a.id) === String(albumId));
      if (!targetAlbum) {
        return NextResponse.json(
          { success: false, error: "Không tìm thấy album" },
          { status: 404 }
        );
      }

      const now = new Date();
      const dateStr = now.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });

      const newPhoto: Photo = {
        id: Date.now(),
        title,
        date: dateStr,
        location: location || targetAlbum.location,
        img,
        people: people && people.length > 0 ? people : ["huu_tam", "tu_tu"],
        description: description || "Khoảnh khắc đáng nhớ trong sự kiện.",
        likes: 1,
        liked: true,
      };

      targetAlbum.photos.unshift(newPhoto);
      saveAlbums(albums);
      return NextResponse.json({ success: true, photo: newPhoto, albums });
    }

    if (action === "add_photos_bulk") {
      const { albumId, photosList } = body;
      const targetAlbum = albums.find((a) => String(a.id) === String(albumId));
      if (!targetAlbum) {
        return NextResponse.json(
          { success: false, error: "Không tìm thấy album" },
          { status: 404 }
        );
      }

      const now = new Date();
      const dateStr = now.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });

      const newPhotos: Photo[] = photosList.map((item: any, idx: number) => ({
        id: Date.now() + idx,
        title: item.title || "Kỷ niệm sự kiện",
        date: item.date || dateStr,
        location: item.location || targetAlbum.location,
        province: targetAlbum.province,
        img: item.img,
        people:
          item.people && item.people.length > 0
            ? item.people
            : ["huu_tam", "tu_tu"],
        description: item.description || "Khoảnh khắc đáng nhớ trong sự kiện.",
        likes: 1,
        liked: true,
      }));

      targetAlbum.photos.unshift(...newPhotos);
      saveAlbums(albums);
      return NextResponse.json({ success: true, photos: newPhotos, albums });
    }

    if (action === "toggle_like") {
      const { photoId } = body;
      let matched = false;
      albums.forEach((alb) => {
        alb.photos.forEach((p) => {
          if (String(p.id) === String(photoId)) {
            p.liked = !p.liked;
            p.likes += p.liked ? 1 : -1;
            matched = true;
          }
        });
      });

      if (matched) {
        saveAlbums(albums);
      }
      return NextResponse.json({ success: true, albums });
    }

    return NextResponse.json(
      { success: false, error: "Hành động không hợp lệ" },
      { status: 400 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
