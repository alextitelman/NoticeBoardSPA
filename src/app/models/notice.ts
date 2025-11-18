export interface Notice {
  id: number;
  title: string;
  message: string;
  postedBy: string;
  postedOn: Date;
  imageUrl: string;
  location?: {
    lat: number;
    lng: number;
  };
  address?: string; // optional property for human-readable location

}


export class AppModule { }


