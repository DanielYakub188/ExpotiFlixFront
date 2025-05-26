import { Track } from "./tracks";
export interface TracksResponse {
  href: string;
  items: Track[];
  limit: number;
  next: string | null;
  offset: number;
  previous: string | null;
  total: number;
}
