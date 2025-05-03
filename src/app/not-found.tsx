"use client";

import { useRouter } from "next/navigation";

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center p-6">
      <h1 className="text-2xl font-extrabold text-amber-400 mb-4">
        현재 페이지는 개발 중입니다 🚀
      </h1>
      <p className="text-lg text-gray-700 mb-8">조금만 기다려 주세요!</p>
      <button
        onClick={() => router.push("/home")}
        className="px-6 py-3 bg-amber-400 text-white font-semibold rounded-md hover:bg-amber-500 transition"
      >
        홈으로 돌아가기
      </button>
    </div>
  );
}
