"use client";

import { useState, useEffect, use } from "react";
import Image from "next/image";
import CarouselDots from "@/shared/ui/CarouselDots";
import {
  Post,
  POST_STATE,
  InfoPostType,
  InfoPostCategory,
} from "@/entities/post/types";

interface PostDetailProps {
  params: Promise<{
    postsId: string;
  }>;
}

const PostDetail = ({ params }: PostDetailProps) => {
  const { postsId } = use(params);
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        // Mock API response with example data
        const mockData: Post = {
          id: parseInt(postsId),
          state: POST_STATE.ENABLED,
          isTop: true,
          isSecret: false,
          isComment: false,
          viewCount: 0,
          thumbnail:
            "https://file.sosangsangjeom.com/images/1751795459281_%EC%B0%BD%ED%8F%AC%EC%9B%90/original.png",
          title: "예시 게시글 제목",
          content:
            "이것은 예시 게시글의 내용입니다. 가독성을 높이기 위해 줄 간격을 유지합니다.",
          images: [
            "https://file.sosangsangjeom.com/images/1751795459281_%EC%B0%BD%ED%8F%AC%EC%9B%90/original.png",
            "https://via.placeholder.com/800x400?text=Placeholder+Image+2",
            "https://via.placeholder.com/800x400?text=Placeholder+Image+3",
          ],
          files: [],
          postTypeId: 1,
          postCategoryId: 1,
          adminId: 12,
          userId: null,
          createdAt: "2025-06-26T08:48:01.828Z",
          updatedAt: "2025-07-06T09:51:10.768Z",
          type: {
            id: 1,
            value: "공지",
            categories: [], // Added missing property
            posts: [], // Added missing property
          } as InfoPostType, // Cast to InfoPostType
          category: {
            id: 1,
            value: "일반",
            postTypeId: 1,
            type: {} as InfoPostType, // Added missing property, cast to InfoPostType
            posts: [], // Added missing property
          } as InfoPostCategory, // Cast to InfoPostCategory
          comments: [],
        };

        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 500));

        setPost(mockData);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "An unknown error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [postsId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        로딩 중...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen text-red-500">
        에러: {error}
      </div>
    );
  }

  if (!post) {
    return (
      <div className="flex justify-center items-center h-screen">
        게시글을 찾을 수 없습니다.
      </div>
    );
  }

  const handlePrevImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === 0 ? post.images.length - 1 : prevIndex - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === post.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="container mx-auto p-4 md:p-6 lg:p-8 max-w-3xl">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900 leading-tight">
        {post.title}
      </h1>

      <div className="mb-8">
        {post.images && post.images.length > 0 ? (
          <div className="relative w-full h-64 md:h-96 bg-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
            <Image
              src={post.images[currentImageIndex]}
              alt={`Image ${currentImageIndex + 1}`}
              layout="fill"
              objectFit="contain"
              className="transition-opacity duration-300"
            />
            {post.images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full z-10 hover:bg-opacity-75 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-2 top-1/2 -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full z-10 hover:bg-opacity-75 transition-colors"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </>
            )}
            {post.images.length > 1 && (
              <div className="absolute bottom-2">
                <CarouselDots
                  total={post.images.length}
                  currentIndex={currentImageIndex}
                />
              </div>
            )}
          </div>
        ) : (
          <div className="w-full h-64 md:h-96 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
            이미지가 없습니다.
          </div>
        )}
      </div>

      <div
        className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: post.content }}
      />
    </div>
  );
};

export default PostDetail;
