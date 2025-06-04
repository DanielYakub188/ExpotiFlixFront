// tracks.ts
export interface Track {
  album: Album;
  artists: Artist[];
  available_markets: string[];
  disc_number: number;
  duration_ms: number;
  explicit: boolean;
  external_ids: {
    isrc: string;
  };
  external_urls: {
    spotify: string;
  };
  href: string;
  id: string;
  is_local: boolean;
  is_playable: boolean;
  name: string;
  popularity: number;
  preview_url: string | null;
  track_number: number;
  type: string;
  uri: string;
  saved?: boolean;
}

export interface Album {
tracks: any;
  album_type: string;
  artists: Artist[];
  available_markets: string[];
  external_urls: {
    spotify: string;
  };
  href: string;
  id: string;
  images: Image[];  // <== Importante: está presente y lo usas en el template
  name: string;
  release_date: string;  // <== aparece en tabla
  total_tracks: number;
  type: string;
  uri: string;
}
export interface AlbumResponse {
  href: string;
  items: Album[];
  limit: number;
  next: string | null;
  offset: number;
  previous: string | null;
  total: number;
}
export interface Artist {
  external_urls: {
    spotify: string;
  };
  href: string;
  id: string;
  name: string;
  type: string;
  uri: string;
}

export interface Image {
  height?: number;
  url: string;
  width?: number;
}
interface AlbumWithTracks extends Album {
  tracks: {
    href: string;
    items: Track[];  // Aquí están las canciones
    limit: number;
    next: string | null;
    offset: number;
    previous: string | null;
    total: number;
  };
}