import { ImageObject } from "./ImageObject";

export type PlaylistObject = {
  collaborative?: boolean;
  description?: string;
  external_urls?: unknown;
  followers?: unknown;
  href?: string;
  id?: string;
  images?: ImageObject[];
  name?: string;
  owner?: unknown;
  public?: boolean;
  snapshot_id?: string;
  tracks?: unknown;
  type?: string;
  uri?: string;
};
