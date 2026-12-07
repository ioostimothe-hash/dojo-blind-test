import { ImageObject } from "./ImageObject";

export type AlbumBase = {
  album_type: string;
  total_tracks: number;
  available_markets: string[];
  external_urls: unknown;
  href: string;
  id: string;
  images: ImageObject[];
  name: string;
  release_date: string;
  release_date_precision: string;
  restrictions?: unknown;
  type: string;
  uri: string;
};
