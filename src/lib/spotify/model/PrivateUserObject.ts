import { ImageObject } from "./ImageObject";

export type PrivateUserObject = {
  country?: string;
  display_name?: string;
  email?: string;
  explicit_content?: unknown;
  external_urls?: unknown;
  followers?: unknown;
  href?: string;
  id?: string;
  images?: ImageObject[];
  product?: string;
  type?: string;
  uri?: string;
};
