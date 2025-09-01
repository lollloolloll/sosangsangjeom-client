"use client";

import { useRef } from "react";
import Close from "@icons/imageUploader_close.svg";
import CameraIcon from "@icons/imageUploader_camera.svg";
import { ImageUploaderStore, PostUploadImages, IconButton } from "@/shared";
import Image from "next/image";
import { createCollaborationStore } from "@/entities/collaboration";

export default function ImageUploader() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const images = ImageUploaderStore((s) => s.images);
  const addImage = ImageUploaderStore((s) => s.addImage);
  const removeImage = ImageUploaderStore((s) => s.removeImage);
  const updateCollaborationStoreField = createCollaborationStore((s) => s.updateField);

  // 이미지 업로드
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    const fileList = Array.from(files).slice(0, 10 - images.length); // 최대 10장
    if (fileList.length === 0) return;

    const urls = await PostUploadImages(fileList);

    const urlsWithSuffix = urls.map(url => `${url}original.png`);

    urlsWithSuffix.forEach((url, idx) => {
      const file = fileList[idx];
      addImage({
        id: `${file.name}-${Date.now()}`,
        url,
      });
    });

    // Update the collaboration store with the new image URLs
    updateCollaborationStoreField(
      "imageUrl",
      [...images.map((img) => img.url), ...urlsWithSuffix]
    );

    e.target.value = "";
  };

  // 이미지 삭제
  const handleRemove = (id: string) => {
    removeImage(id);
    // Update the collaboration store after removing an image
    updateCollaborationStoreField(
      "imageUrl",
      images.filter((img) => img.id !== id).map((img) => img.url)
    );
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  console.log("현재 이미지 배열:", images);

  return (
    <div>
      <div className="w-full overflow-x-visible scrollbar-hidden">
        <div className="flex gap-2 w-max">
          {images.length < 10 && (
            <button
              onClick={triggerFileInput}
              className="max-w-24 min-w-24 max-h-24 min-h-24 aspect-square bg-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-500 text-subheadline"
            >
              <CameraIcon />
              {images.length}/10
            </button>
          )}

          {images.map((img) => (
            <div
              key={img.id}
              className="relative w-24 h-24 bg-gray-200 rounded-lg"
            >
              <Image
                src={img.url}
                alt="업로드 이미지"
                className="object-cover rounded-lg"
                fill
                objectFit="cover"
              />

              {img.isMain && (
                <div className="absolute bottom-0 left-0 w-full bg-black bg-opacity-50 text-gray-100 text-subheadline text-center py-2 rounded-b-lg">
                  대표 사진
                </div>
              )}
              {/* 닫기 버튼 */}
              <div className="absolute -top-4 -right-4">
                <IconButton icon={Close} onClick={() => handleRemove(img.id)} />
              </div>
            </div>
          ))}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileChange}
          className="hidden"
        />
      </div>
    </div>
  );
}
