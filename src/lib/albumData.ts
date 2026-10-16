import fs from "fs";
import path from "path";
import { Album, FamilyMember } from "@/types/album";
import { DEFAULT_ALBUMS, DEFAULT_MEMBERS } from "@/data/initialData";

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

export function getAlbums(): Album[] {
  try {
    ensureDataFiles();
    const content = fs.readFileSync(ALBUMS_FILE, "utf8");
    return JSON.parse(content);
  } catch (err) {
    console.error("Error reading albums:", err);
    return DEFAULT_ALBUMS;
  }
}

export function saveAlbums(albums: Album[]) {
  ensureDataFiles();
  fs.writeFileSync(ALBUMS_FILE, JSON.stringify(albums, null, 2), "utf8");
}

export function getMembers(): FamilyMember[] {
  try {
    ensureDataFiles();
    const content = fs.readFileSync(MEMBERS_FILE, "utf8");
    return JSON.parse(content);
  } catch (err) {
    console.error("Error reading members:", err);
    return DEFAULT_MEMBERS;
  }
}
