export interface SpotifyArtistResponse0
{
  artists: SpotifyArtistResponse0
}
export interface SpotifyArtistsResponse {
  href: string;
  items: Artist[];
  limit: number;
  next: string | null;
  cursors: 
  {
    after: undefined | null
  },
  offset: number | undefined;
  previous: string | null;
  total: number;
}

export interface Artist {
  external_urls: {
    spotify: string;
  };
  followers: {
    href: string | null;
    total: number;
  };
  genres: string[];
  href: string;
  id: string;
  images: Image[];
  name: string;
  popularity: number;
  type: string;
  uri: string;
}

export interface Image {
  height?: number;
  url: string;
  width?: number;
}