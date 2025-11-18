export interface Notice {
  id?: number;
  title: string;
  message: string;
  postedBy?: string;
  postedOn?: string;
  imageUrl?: string;

  latitude?: number;
  longitude?: number;
  address?: string;
}