import { Track } from "./tracks";
export interface TracksResponse {
  href: string; 
  items: {
    added_at: string;
    track: Track | any;
  }[] | any;
  limit: number;
  next: string | null;
  offset: number;
  previous: string | null;
  total: number;
}
export interface TracksWrapper {
  tracks: TracksResponse
}
