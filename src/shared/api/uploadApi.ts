// import axios from "axios";
import { mockImageUploadResponse } from "@/mocks/imageMock";

/**
 * 이미지 파일들을 서버에 업로드
 * POST: /uploads/images
 * @param files File[]
 * @returns string[] 업로드된 이미지 URL 배열
 */
export const PostUploadImages = async (files: File[]): Promise<string[]> => {
  const formData = new FormData();
  files.forEach((file) => {
    formData.append("images", file);
  });

  // const { data } = await axios.post("/uploads/images", formData, {
  //   headers: {
  //     "Content-Type": "multipart/form-data",
  //   },
  // });
  // return data.data;

  return mockImageUploadResponse(files);
};
