import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata, Viewport } from "next";

import { getPostsUniqueRequest, GetPostsUniqueData } from "@/entities/post";


// URL 유효성 검사 함수
function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

// 페이지 props 타입을 정의합니다. (Promise로 래핑)
interface PostDetailPageProps {
  params: Promise<{
    postsId: string;
  }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

// 동적 메타데이터 생성 (SEO 및 공유용)
export async function generateMetadata({
  params,
}: PostDetailPageProps): Promise<Metadata> {
  const { postsId } = await params; // await 추가
  const postsIdNum = Number(postsId);
  if (isNaN(postsIdNum)) return { title: "잘못된 요청" };

  try {
    const response = await getPostsUniqueRequest({ id: postsIdNum });
    if (!response.data) return { title: "게시글 없음" };

    const post = response.data; // GetPostsUniqueData 타입 사용

    return {
      title: post.title,
      description: post.content.replace(/<[^>]*>?/gm, "").substring(0, 150), // HTML 태그 제거 후 요약
      openGraph: {
        title: post.title,
        images:
          post.thumbnail && isValidUrl(post.thumbnail)
            ? [post.thumbnail]
            : ["/default-og-image.png"],
      },
    };
  } catch {
    return { title: "오류", description: "게시글을 불러오는 중 오류 발생" };
  }
}

// viewport 설정 (Next.js 권장사항)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

// 페이지 컴포넌트
export default async function PostDetailPage({ params }: PostDetailPageProps) {
  const { postsId } = await params; // await 추가
  const postsIdNum = Number(postsId);

  // postsId가 유효한 숫자가 아니면 404 페이지 표시
  if (isNaN(postsIdNum)) {
    notFound();
  }

  let post: GetPostsUniqueData;

  try {
    const response = await getPostsUniqueRequest({ id: postsIdNum });

    if (!response.data) {
      notFound();
    }

    post = response.data; // 타입 캐스팅 제거
  } catch {
    console.error("Failed to fetch post");
    notFound();
  }

  return (
    <main className="container mx-auto max-w-4xl p-4 md:p-6 lg:p-8">
      <article className="bg-white shadow-lg rounded-lg overflow-hidden">
        <div className="p-6 md:p-8">
          {/* 카테고리 및 제목 */}
          <div className="mb-4">
            <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
              {post.category?.value || post.type.value}
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold mb-3 text-gray-900 leading-tight">
            {post.title}
          </h1>

          {/* 메타 정보: 게시글 타입, 작성일, 조회수 */}
          <div className="flex items-center text-sm text-gray-500 mb-6 space-x-4">
            <span>{post.type.value}</span>
            <span className="text-gray-300">|</span>
            <span>{new Date(post.createdAt).toLocaleDateString("ko-KR")}</span>
            <span className="text-gray-300">|</span>
            <span>조회수 {post.viewCount}</span>
          </div>
        </div>

        {/* 썸네일 이미지가 있을 경우 표시 */}
        {post.thumbnail && isValidUrl(post.thumbnail) && (
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            {" "}
            {/* 16:9 비율 */}
            <Image
              src={post.thumbnail}
              alt={`${post.title} 썸네일`}
              fill
              style={{ objectFit: "cover" }}
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        )}

        {/* 게시글 내용 */}
        <div
          className="p-6 md:p-8 prose lg:prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* 본문 내 추가 이미지 목록 */}
        {post.images && post.images.filter(isValidUrl).length > 0 && (
          <div className="p-6 md:p-8 border-t border-gray-200">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              관련 이미지
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {post.images.filter(isValidUrl).map((imgUrl, index) => (
                <div key={index} className="relative aspect-square">
                  <Image
                    src={imgUrl}
                    alt={`${post.title} 이미지 ${index + 1}`}
                    fill
                    style={{ objectFit: "cover" }}
                    className="rounded-md"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 첨부파일 목록 */}
        {post.files && post.files.length > 0 && (
          <div className="p-6 md:p-8 bg-gray-50 border-t border-gray-200">
            <h3 className="text-lg font-semibold mb-4 text-gray-800">
              첨부파일
            </h3>
            <ul className="space-y-2">
              {post.files.map((fileUrl, index) => {
                const fileName =
                  fileUrl.split("/").pop() || `파일 ${index + 1}`;
                return (
                  <li key={index}>
                    <a
                      href={fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
                    >
                      {fileName}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </article>
    </main>
  );
}
