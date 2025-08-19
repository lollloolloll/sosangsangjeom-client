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

    const post = response.data;

    return {
      title: post.title,
      description: post.content.replace(/<[^>]*>?/gm, "").substring(0, 150),
      openGraph: {
        title: post.title,
        images:
          post.thumbnail && isValidUrl(post.thumbnail)
            ? [post.thumbnail]
            : post.images?.length > 0 && isValidUrl(post.images[0])
            ? [post.images[0]]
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

  if (isNaN(postsIdNum)) {
    notFound();
  }

  let post: GetPostsUniqueData;

  try {
    const response = await getPostsUniqueRequest({ id: postsIdNum });

    if (!response.data) {
      notFound();
    }

    post = response.data;
  } catch (error) {
    console.error("Failed to fetch post:", error);
    notFound();
  }

  return (
    <div className="w-full md:max-w-[420px] mx-auto h-safe-screen font-pretendard bg-gray-100 overflow-auto scrollbar-hidden">
      {/* Header with breadcrumb */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="px-4">
          <div className="flex items-center justify-between h-12">
            <div className="flex items-center space-x-1 text-xs text-gray-600">
              <span>홈</span>
              <span>/</span>
              <span>{post.category?.value || post.type.value}</span>
              <span>/</span>
              <span className="text-gray-900 font-medium">게시글</span>
            </div>
            <div className="flex items-center space-x-2">
              <button className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z"
                  />
                </svg>
              </button>
              <button className="p-1.5 text-gray-400 hover:text-gray-600 transition-colors">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <main className="px-4 pt-4 pb-28">
        <article className="bg-white rounded-lg overflow-hidden">
          {/* Post Header */}
          <header className="px-4 pt-4 pb-3">
            <div className="flex items-center justify-between mb-3">
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                {post.category?.value || post.type.value}
              </span>
              <div className="flex items-center space-x-3 text-xs text-gray-500">
                <span className="flex items-center">
                  <svg
                    className="w-3 h-3 mr-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  {post.viewCount}
                </span>
                <span className="flex items-center">
                  <svg
                    className="w-3 h-3 mr-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {new Date(post.createdAt).toLocaleDateString("ko-KR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>

            <h1 className="text-lg font-bold text-gray-900 leading-tight mb-2">
              {post.title}
            </h1>
          </header>

          {/* Main Images - 글보다 위에 배치 (원본 비율 유지) */}
          {post.images && post.images.filter(isValidUrl).length > 0 && (
            <section className="mb-4">
              <div className="space-y-3">
                {/* 첫 번째 메인 이미지 */}
                {post.images
                  .filter(isValidUrl)
                  .slice(0, 1)
                  .map((imgUrl, index) => (
                    <div key={index}>
                      <Image
                        src={imgUrl}
                        alt={`${post.title} 메인 이미지`}
                        width={0}
                        height={0}
                        sizes="100vw"
                        style={{ width: "100%", height: "auto" }}
                        priority
                      />
                    </div>
                  ))}

                {/* 나머지 이미지들 */}
                {post.images.filter(isValidUrl).length > 1 && (
                  <div className="grid grid-cols-3 gap-2 px-4">
                    {post.images
                      .filter(isValidUrl)
                      .slice(1)
                      .map((imgUrl, index) => (
                        <div
                          key={index + 1}
                          className="rounded-lg overflow-hidden"
                        >
                          <Image
                            src={imgUrl}
                            alt={`${post.title} 이미지 ${index + 2}`}
                            width={0}
                            height={0}
                            sizes="100vw"
                            style={{ width: "100%", height: "auto" }}
                          />
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Content Section */}
          <div className="px-4 pb-4">
            <div
              className="text-sm text-gray-800 leading-relaxed space-y-2 [&>h1]:text-base [&>h1]:font-bold [&>h1]:text-gray-900 [&>h2]:text-base [&>h2]:font-semibold [&>h2]:text-gray-900 [&>h3]:text-sm [&>h3]:font-semibold [&>h3]:text-gray-900 [&>p]:text-gray-700 [&>p]:leading-6 [&>a]:text-blue-600 [&>a]:no-underline hover:[&>a]:underline [&>strong]:text-gray-900 [&>strong]:font-semibold [&>ul]:text-gray-700 [&>ol]:text-gray-700 [&>li]:text-gray-700 [&>li]:leading-5 [&>blockquote]:border-l-2 [&>blockquote]:border-blue-500 [&>blockquote]:bg-blue-50 [&>blockquote]:py-2 [&>blockquote]:px-3 [&>blockquote]:text-blue-900 [&>blockquote]:rounded-r [&>blockquote]:text-sm"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </div>

          {/* Files Section */}
          {post.files && post.files.length > 0 && (
            <section className="px-4 pb-4">
              <div className="border-t border-gray-200 pt-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                  <svg
                    className="w-4 h-4 mr-1 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13"
                    />
                  </svg>
                  첨부파일
                </h3>
                <div className="space-y-2">
                  {post.files.map((fileUrl, index) => {
                    const fileName =
                      fileUrl.split("/").pop() || `파일 ${index + 1}`;
                    return (
                      <a
                        key={index}
                        href={fileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                      >
                        <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                          <svg
                            className="w-4 h-4 text-blue-600"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                            />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {fileName}
                          </p>
                          <p className="text-xs text-gray-500">파일 다운로드</p>
                        </div>
                        <div className="flex-shrink-0">
                          <svg
                            className="w-4 h-4 text-gray-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </section>
          )}
        </article>

        {/* Back Button */}
        <div className="mt-4">
          <button className="w-full inline-flex items-center justify-center px-4 py-3 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors">
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            목록으로 돌아가기
          </button>
        </div>
      </main>
    </div>
  );
}
