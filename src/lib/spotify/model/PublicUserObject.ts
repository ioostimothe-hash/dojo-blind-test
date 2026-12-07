import { ImageObject } from "./ImageObject";

export type PublicUserObject = {
  display_name?: string;
  external_urls?: unknown;
  followers?: unknown;
  href?: string;
  id?: string;
  images?: ImageObject[];
  type?: string;
  uri?: string;
};
