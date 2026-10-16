import fs from "fs";
import path from "path";
import { Album, FamilyMember, Photo } from "@/types/album";
import { DEFAULT_ALBUMS, DEFAULT_MEMBERS } from "@/data/initialData";
import { supabase, isSupabaseConfigured } from "./supabase";

const DATA_DIR = path.join(process.cwd(), "data");
const ALBUMS_FILE = path.join(DATA_DIR, "albums.json");
const MEMBERS_FILE = path.join(DATA_DIR, "members.json");

function ensureDataFiles() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(ALBUMS_FILE)) {
    fs.writeFileSync(ALBUMS_FILE, JSON.stringify(DEFAULT_ALBUMS, null, 2), "utf8");
  }
  if (!fs.existsSync(MEMBERS_FILE)) {
    fs.writeFileSync(MEMBERS_FILE, JSON.stringify(DEFAULT_MEMBERS, null, 2), "utf8");
  }
}

async function seedSupabaseIfEmpty() {
  if (!isSupabaseConfigured || !supabase) return;
  try {
    const { count } = await supabase.from("albums").select("*", { count: "exact", head: true });
    if (count === 0) {
      const memberRows = DEFAULT_MEMBERS.map((m) => ({
        id: m.id,
        name: m.name,
        relation: m.relation,
        dob: m.dob,
        bio: m.bio,
        avatar: m.avatar,
      }));
      await supabase.from("members").upsert(memberRows, { onConflict: "id" });

      const albumRows = DEFAULT_ALBUMS.map((a) => ({
        id: a.id,
        title: a.title,
        year: a.year,
        province: a.province,
        location: a.location,
        cover: a.cover,
        description: a.description,
        event: a.event,
      }));
      await supabase.from("albums").upsert(albumRows, { onConflict: "id" });

      const photoRows = DEFAULT_ALBUMS.flatMap((a) =>
        a.photos.map((p) => ({
          id: p.id,
          album_id: a.id,
          title: p.title,
          date: p.date,
          year: p.year,
          province: p.province,
          location: p.location,
          event: p.event,
          img: p.img,
          people: p.people,
          description: p.description,
          likes: p.likes,
          liked: p.liked,
        }))
      );
      if (photoRows.length > 0) {
        await supabase.from("photos").upsert(photoRows, { onConflict: "id" });
      }
    }
  } catch (e) {
    console.warn("Auto-seed error (non-fatal):", e);
  }
}

// 1. Fetch Albums with Photos
export async function getAlbums(): Promise<Album[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      await seedSupabaseIfEmpty();
      const { data: albumRows, error: albumError } = await supabase
        .from("albums")
        .select("*")
        .order("year", { ascending: false });

      if (albumError) throw albumError;

      const { data: photoRows, error: photoError } = await supabase
        .from("photos")
        .select("*")
        .order("created_at", { ascending: false });

      if (photoError) throw photoError;

      if (albumRows && albumRows.length > 0) {
        return albumRows.map((alb: any) => ({
          id: alb.id,
          title: alb.title,
          year: String(alb.year),
          province: alb.province,
          location: alb.location,
          cover: alb.cover,
          description: alb.description,
          event: alb.event,
          photos: (photoRows || [])
            .filter((p: any) => String(p.album_id) === String(alb.id))
            .map((p: any) => ({
              id: p.id,
              albumId: p.album_id,
              title: p.title,
              date: p.date,
              year: p.year,
              province: p.province,
              location: p.location,
              event: p.event,
              img: p.img,
              people: p.people || [],
              description: p.description,
              likes: p.likes || 0,
              liked: Boolean(p.liked),
            })),
        }));
      }
    } catch (err) {
      console.warn("Supabase fetch albums error, falling back to local file:", err);
    }
  }

  // Fallback to local JSON
  try {
    ensureDataFiles();
    const content = fs.readFileSync(ALBUMS_FILE, "utf8");
    return JSON.parse(content);
  } catch (err) {
    return DEFAULT_ALBUMS;
  }
}

// 2. Fetch Members
export async function getMembers(): Promise<FamilyMember[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from("members").select("*");
      if (!error && data && data.length > 0) {
        return data.map((m: any) => ({
          id: m.id,
          name: m.name,
          relation: m.relation,
          dob: m.dob,
          bio: m.bio,
          avatar: m.avatar,
        }));
      }
    } catch (err) {
      console.warn("Supabase fetch members error, falling back to local file:", err);
    }
  }

  // Fallback to local JSON
  try {
    ensureDataFiles();
    const content = fs.readFileSync(MEMBERS_FILE, "utf8");
    return JSON.parse(content);
  } catch (err) {
    return DEFAULT_MEMBERS;
  }
}

// 3. Create Album
export async function createAlbum(album: Album): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { error } = await supabase.from("albums").insert({
        id: album.id,
        title: album.title,
        year: album.year,
        province: album.province,
        location: album.location,
        cover: album.cover,
        description: album.description,
        event: album.event,
      });
      if (error) throw error;
      return true;
    } catch (err) {
      console.warn("Supabase create album error:", err);
    }
  }

  // Local fallback
  ensureDataFiles();
  const albums = await getAlbums();
  albums.unshift(album);
  fs.writeFileSync(ALBUMS_FILE, JSON.stringify(albums, null, 2), "utf8");
  return true;
}

// 4. Insert Photos
export async function insertPhotos(
  photos: Photo[],
  albumId: string | number
): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      const rows = photos.map((p) => ({
        id: p.id,
        album_id: albumId,
        title: p.title,
        date: p.date,
        year: p.year,
        province: p.province,
        location: p.location,
        event: p.event,
        img: p.img,
        people: p.people || [],
        description: p.description,
        likes: p.likes || 1,
        liked: Boolean(p.liked),
      }));

      const { error } = await supabase.from("photos").insert(rows);
      if (error) throw error;
      return true;
    } catch (err) {
      console.warn("Supabase insert photos error:", err);
    }
  }

  // Local fallback
  ensureDataFiles();
  const albums = await getAlbums();
  const target = albums.find((a) => String(a.id) === String(albumId));
  if (target) {
    target.photos.unshift(...photos);
    fs.writeFileSync(ALBUMS_FILE, JSON.stringify(albums, null, 2), "utf8");
  }
  return true;
}

// 5. Toggle Photo Like
export async function togglePhotoLike(photoId: string | number): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from("photos")
        .select("likes, liked")
        .eq("id", photoId)
        .single();

      if (!error && data) {
        const nextLiked = !data.liked;
        const nextLikes = (data.likes || 0) + (nextLiked ? 1 : -1);
        await supabase
          .from("photos")
          .update({ liked: nextLiked, likes: nextLikes })
          .eq("id", photoId);
        return true;
      }
    } catch (err) {
      console.warn("Supabase toggle like error:", err);
    }
  }

  // Local fallback
  ensureDataFiles();
  const albums = await getAlbums();
  albums.forEach((alb) => {
    alb.photos.forEach((p) => {
      if (String(p.id) === String(photoId)) {
        p.liked = !p.liked;
        p.likes += p.liked ? 1 : -1;
      }
    });
  });
  fs.writeFileSync(ALBUMS_FILE, JSON.stringify(albums, null, 2), "utf8");
  return true;
}
