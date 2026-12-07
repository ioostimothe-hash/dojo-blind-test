import { ImageObject } from "./ImageObject";

export type ArtistObject = {
  external_urls?: unknown;
  followers?: unknown;
  genres?: string[];
  href?: string;
  id?: string;
  images?: ImageObject[];
  name?: string;
  popularity?: number;
  type?: string;
  uri?: string;
};
