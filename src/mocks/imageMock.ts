export const mockImageUploadResponse = (files: File[]): string[] => {
  return files.map(
    (_, i) => `https://placehold.co/600x400?text=Mock+Image+${i + 1}`
  );
};
