"use client";

import { useEffect } from "react";

/**
 * 다음 주소 API 스크립트를 클라이언트 사이드에서 최초 1회만 로드하기 위한 커스텀 훅
 */
export const useDaumPostcode = () => {
  useEffect(() => {
    const scriptId = "daum-postcode-script"; // 스크립트 중복 로드를 막기 위한 ID
    const existingScript = document.getElementById(scriptId); // 이미 로드됐는지 확인

    if (!existingScript) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src =
        "//t1.daumcdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);
};
