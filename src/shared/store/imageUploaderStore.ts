import { create } from "zustand";
import { UploadedImage } from "../types";

interface IImageUploaderStore {
  images: UploadedImage[];
  setImages: (images: UploadedImage[]) => void;
  addImage: (image: UploadedImage) => void;
  removeImage: (id: string) => void;
  resetImages: () => void;
}

export const ImageUploaderStore = create<IImageUploaderStore>((set) => ({
  images: [],
  setImages: (images) =>
    set(() => ({
      images: images.map((img, idx) => ({
        ...img,
        isMain: idx === 0,
      })),
    })),
  addImage: (image) =>
    set((state) => {
      const newList = [...state.images, image].slice(0, 10);
      return {
        images: newList.map((img, idx) => ({
          ...img,
          isMain: idx === 0,
        })),
      };
    }),
  removeImage: (id) =>
    set((state) => {
      const newList = state.images.filter((img) => img.id !== id);
      return {
        images: newList.map((img, idx) => ({
          ...img,
          isMain: idx === 0,
        })),
      };
    }),
  resetImages: () => set({ images: [] }),
}));
