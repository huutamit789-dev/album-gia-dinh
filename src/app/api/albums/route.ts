import { NextResponse } from "next/server";
import {
  getAlbums,
  getMembers,
  createAlbum,
  insertPhotos,
  togglePhotoLike,
} from "@/lib/albumData";
import { Album, Photo } from "@/types/album";

export async function GET() {
  try {
    const albums = await getAlbums();
    const members = await getMembers();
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

    if (action === "create_album") {
      const { title, year, province, location, cover, description, event } = body;
      const newAlbum: Album = {
        id: Date.now(),
        title,
        year: String(year),
        province,
        location,
        cover,
        description: description || "Album sự kiện kỷ niệm gia đình.",
        event: event || "Sự kiện",
        photos: [],
      };
      await createAlbum(newAlbum);
      const updatedAlbums = await getAlbums();
      return NextResponse.json({ success: true, album: newAlbum, albums: updatedAlbums });
    }

    if (action === "add_photo") {
      const { albumId, title, img, location, description, people, event } = body;
      const now = new Date();
      const dateStr = now.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });

      const newPhoto: Photo = {
        id: Date.now(),
        albumId,
        title,
        date: dateStr,
        year: String(now.getFullYear()),
        location: location || "Tây Ninh",
        event: event || "Kỷ niệm",
        img,
        people: people && people.length > 0 ? people : ["huu_tam", "tu_tu"],
        description: description || "Khoảnh khắc đáng nhớ trong sự kiện.",
        likes: 1,
        liked: true,
      };

      await insertPhotos([newPhoto], albumId);
      const updatedAlbums = await getAlbums();
      return NextResponse.json({ success: true, photo: newPhoto, albums: updatedAlbums });
    }

    if (action === "add_photos_bulk") {
      const { albumId, photosList } = body;
      const now = new Date();
      const dateStr = now.toLocaleDateString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      });

      const newPhotos: Photo[] = photosList.map((item: any, idx: number) => ({
        id: Date.now() + idx,
        albumId,
        title: item.title || "Kỷ niệm sự kiện",
        date: item.date || dateStr,
        year: String(now.getFullYear()),
        location: item.location || "Tây Ninh",
        event: item.event || "Kỷ niệm",
        img: item.img,
        people:
          item.people && item.people.length > 0
            ? item.people
            : ["huu_tam", "tu_tu"],
        description: item.description || "Khoảnh khắc đáng nhớ trong sự kiện.",
        likes: 1,
        liked: true,
      }));

      await insertPhotos(newPhotos, albumId);
      const updatedAlbums = await getAlbums();
      return NextResponse.json({ success: true, photos: newPhotos, albums: updatedAlbums });
    }

    if (action === "toggle_like") {
      const { photoId } = body;
      await togglePhotoLike(photoId);
      const updatedAlbums = await getAlbums();
      return NextResponse.json({ success: true, albums: updatedAlbums });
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
