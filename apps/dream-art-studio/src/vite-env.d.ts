/// <reference types="vite/client" />
import type { LibraryAsset } from "./types";
declare global {
  interface Window {
    dreamArt?: {
      isDesktop: boolean;
      listAssets(): Promise<LibraryAsset[]>;
      importAssets(): Promise<LibraryAsset[]>;
      readAsset(id: string): Promise<{ mimeType: string; base64: string }>;
      removeAsset(id: string): Promise<LibraryAsset[]>;
    };
  }
}
export {};
