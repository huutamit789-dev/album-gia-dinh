export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  dob: string;
  bio: string;
  avatar: string;
}

export interface Photo {
  id: number | string;
  title: string;
  date: string;
  location: string;
  province?: string;
  img: string;
  people: string[]; // member ids
  description: string;
  likes: number;
  liked?: boolean;
  event?: string;
  albumTitle?: string;
  albumId?: number | string;
  year?: string;
}

export interface Album {
  id: number | string;
  title: string;
  year: string;
  province: string;
  location: string;
  cover: string;
  description: string;
  event?: string;
  photos: Photo[];
}
