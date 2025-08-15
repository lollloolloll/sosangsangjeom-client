"use client";
import { useState } from "react";
import {
  postAgreementsLikes,
  deleteAgreementsLikes,
} from "@/entities/collaboration";

/**
 * 소상팩 게시글 좋아요/좋아요 취소를 처리하는 커스텀 훅
 */
export const useCollaborationLike = () => {
  const [isLiking, setIsLoading] = useState(false);

  const toggleLike = async (
    collaborationId: number,
    isCurrentlyLiked: boolean
  ): Promise<boolean> => {
    if (isLiking) return false;

    setIsLoading(true);
    try {
      if (isCurrentlyLiked) {
        await deleteAgreementsLikes({ agreementsId: collaborationId });
      } else {
        await postAgreementsLikes({ agreementsId: collaborationId });
      }
      return true;
    } catch (error) {
      console.error("좋아요 처리 중 오류가 발생했습니다.", error);
      alert("요청 처리 중 오류가 발생했습니다. 다시 시도해주세요.");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return { toggleLike, isLiking };
};
