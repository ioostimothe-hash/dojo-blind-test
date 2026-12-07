import { ArtistObject } from "./ArtistObject";

export type TrackObject = {
  album?: unknown;
  artists?: ArtistObject[];
  available_markets?: string[];
  disc_number?: number;
  duration_ms?: number;
  explicit?: boolean;
  external_ids?: unknown;
  external_urls?: unknown;
  href?: string;
  id?: string;
  is_playable?: boolean;
  linked_from?: unknown;
  restrictions?: unknown;
  name?: string;
  popularity?: number;
  preview_url?: string;
  track_number?: number;
  type?: string;
  uri?: string;
  is_local?: boolean;
};
