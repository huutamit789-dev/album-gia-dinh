import fs from "fs";
import path from "path";
import { PhotoItem } from "@/types/image";
import { v2 as cloudinary } from "cloudinary";

// Initialize Cloudinary if credentials exist
const isCloudinaryConfigured = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
  process.env.CLOUDINARY_API_KEY &&
  process.env.CLOUDINARY_API_SECRET
);

if (isCloudinaryConfigured) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
  });
}

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "images.json");
const UPLOADS_DIR = path.join(process.cwd(), "public", "uploads");

// Default initial sample images
const DEFAULT_IMAGES: PhotoItem[] = [
  {
    id: "sample-1",
    name: "Núi tuyết hoàng hôn",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1200&auto=format&fit=crop&q=80",
    size: 2450000,
    format: "jpg",
    width: 1920,
    height: 1080,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    tags: ["Thiên nhiên", "Phong cảnh", "Mẫu"],
    storageType: "cloudinary",
  },
  {
    id: "sample-2",
    name: "Rừng thông sương mù",
    url: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=1200&auto=format&fit=crop&q=80",
    size: 1850000,
    format: "jpg",
    width: 1920,
    height: 1280,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    tags: ["Thiên nhiên", "Mẫu"],
    storageType: "cloudinary",
  },
  {
    id: "sample-3",
    name: "Đường chân trời thành phố ban đêm",
    url: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=1200&auto=format&fit=crop&q=80",
    size: 3120000,
    format: "jpg",
    width: 1920,
    height: 1080,
    createdAt: new Date().toISOString(),
    tags: ["Đô thị", "Du lịch", "Mẫu"],
    storageType: "cloudinary",
  },
];

function ensureStorageReady() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_IMAGES, null, 2), "utf8");
  }
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

export function getImages(): PhotoItem[] {
  try {
    ensureStorageReady();
    const data = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading images:", err);
    return DEFAULT_IMAGES;
  }
}

export function saveImages(images: PhotoItem[]) {
  ensureStorageReady();
  fs.writeFileSync(DATA_FILE, JSON.stringify(images, null, 2), "utf8");
}

export function isCloudConfigured(): boolean {
  return isCloudinaryConfigured;
}

export async function uploadToStorage(
  buffer: Buffer,
  fileName: string,
  tags: string[] = []
): Promise<PhotoItem> {
  ensureStorageReady();

  if (isCloudinaryConfigured) {
    // Upload to Cloudinary
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder: "free_gallery",
          resource_type: "auto",
        },
        (error, result) => {
          if (error || !result) {
            reject(error || new Error("Cloudinary upload failed"));
            return;
          }

          const photo: PhotoItem = {
            id: result.public_id.replace(/\//g, "_"),
            publicId: result.public_id,
            name: fileName,
            url: result.secure_url,
            size: result.bytes,
            format: result.format,
            width: result.width,
            height: result.height,
            createdAt: new Date().toISOString(),
            tags: tags.length > 0 ? tags : ["Chung"],
            storageType: "cloudinary",
          };

          const images = getImages();
          images.unshift(photo);
          saveImages(images);

          resolve(photo);
        }
      );

      uploadStream.end(buffer);
    });
  } else {
    // Fallback: Save to local public/uploads directory for zero-setup local dev
    const cleanExt = path.extname(fileName) || ".jpg";
    const baseName = path.basename(fileName, cleanExt).replace(/[^a-zA-Z0-9_-]/g, "_");
    const uniqueId = `${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    const savedFileName = `${baseName}_${uniqueId}${cleanExt}`;
    const filePath = path.join(UPLOADS_DIR, savedFileName);

    fs.writeFileSync(filePath, buffer);

    const photo: PhotoItem = {
      id: uniqueId,
      name: fileName,
      url: `/uploads/${savedFileName}`,
      size: buffer.length,
      format: cleanExt.replace(".", ""),
      createdAt: new Date().toISOString(),
      tags: tags.length > 0 ? tags : ["Chung"],
      storageType: "local",
    };

    const images = getImages();
    images.unshift(photo);
    saveImages(images);

    return photo;
  }
}

export async function deleteImage(id: string): Promise<boolean> {
  const images = getImages();
  const index = images.findIndex((img) => img.id === id);
  if (index === -1) return false;

  const target = images[index];

  // If local file, delete it
  if (target.storageType === "local" && target.url.startsWith("/uploads/")) {
    const filename = path.basename(target.url);
    const filePath = path.join(UPLOADS_DIR, filename);
    if (fs.existsSync(filePath)) {
      try {
        fs.unlinkSync(filePath);
      } catch (err) {
        console.warn("Could not delete local file:", err);
      }
    }
  }

  // If Cloudinary and configured, delete from Cloudinary
  if (target.storageType === "cloudinary" && target.publicId && isCloudinaryConfigured) {
    try {
      await cloudinary.uploader.destroy(target.publicId);
    } catch (err) {
      console.warn("Could not delete from Cloudinary:", err);
    }
  }

  images.splice(index, 1);
  saveImages(images);
  return true;
}
