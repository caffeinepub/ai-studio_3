import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ImageSize {
    height: bigint;
    width: bigint;
}
export enum MediaType {
    logo = "logo",
    youtubeThumbnail = "youtubeThumbnail",
    photo = "photo"
}
export interface backendInterface {
    getMediaTypePresetSize(mediaType: MediaType): Promise<ImageSize>;
}
