"use client";

import { notFound, useRouter, useParams } from "next/navigation";
import { useState, useEffect } from "react";
import Header from "@/widgets/header/ui/Header";
import { getPostsUniqueRequest, GetPostsUniqueData } from "@/entities/post";
import { POST_CATEGORY_META } from "@/entities/post/constants";
import PostTitle from "@/entities/post/ui/PostTitle";
import { EnhancedHtmlViewer } from "@/shared";

// 페이지 컴포넌트
export default function PostDetailPage() {
  const router = useRouter();
  const params = useParams();
  const postsId = params.postsId as string;

  const [post, setPost] = useState<GetPostsUniqueData | null>(null);

  useEffect(() => {
    if (!postsId) return;

    const postsIdNum = Number(postsId);

    if (isNaN(postsIdNum)) {
      notFound();
      return;
    }

    const fetchPost = async () => {
      try {
        const response = await getPostsUniqueRequest({ id: postsIdNum });

        if (!response.data) {
          notFound();
          return;
        }

        setPost(response.data);
      } catch (error) {
        console.error("Failed to fetch post:", error);
        notFound();
      }
    };

    fetchPost();
  }, [postsId]);

  if (!post) {
    return (
      <div className="w-full md:max-w-[360px] mx-auto h-safe-screen font-pretendard bg-gray-100 flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  const categoryLabel =
    post.category && POST_CATEGORY_META[post.category.id]
      ? POST_CATEGORY_META[post.category.id].label
      : "게시글";

  return (
    <div className="w-full md:max-w-[360px] mx-auto h-safe-screen font-pretendard bg-gray-100 overflow-auto scrollbar-hidden">
      {/* Header with breadcrumb */}
      <div className="sticky top-0 z-10">
        <Header
          variant="postDetail"
          title={categoryLabel}
          onBackClick={() => {
            router.back();
          }}
        />
      </div>
      <div className="px-4">
        <PostTitle title={post.title} createdAt={post.createdAt} />
      </div>

      <main className="px-4 pt-4 pb-40">
        {post.content && (
          <EnhancedHtmlViewer
            html={post.content}
            className="text-body text-gray-700 break-keep"
          />
        )}
      </main>
    </div>
  );
}
