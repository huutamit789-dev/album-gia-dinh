export interface PhotoItem {
  id: string;
  url: string;
  name: string;
  size: number; // in bytes
  format?: string;
  width?: number;
  height?: number;
  createdAt: string;
  tags: string[];
  storageType: "local" | "cloudinary";
  publicId?: string;
}

export interface UploadResponse {
  success: boolean;
  image?: PhotoItem;
  error?: string;
}
