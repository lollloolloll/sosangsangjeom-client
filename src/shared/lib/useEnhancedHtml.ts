"use client";

import { useEffect, useRef } from "react";
import { Swiper } from "swiper";

// window.hljs 타입 보강
declare global {
  interface Window {
    hljs?: {
      highlightElement: (element: Element) => void;
    };
  }
}

// --- 스타일 정의 ---
// 스타일을 문자열 리터럴로 정의합니다.
const enhancedHtmlStyles = `
  .lightbox-overlay {
    position: fixed; top: 0; left: 0; width: 100%; height: 100%;
    z-index: 1000; display: flex; align-items: center; justify-content: center;
  }
  .lightbox-backdrop {
    position: absolute; top: 0; left: 0; width: 100%; height: 100%;
    background-color: rgba(0, 0, 0, 0.8);
  }
  .lightbox-container {
    position: relative;
    max-width: 90vw;
    max-height: 80vh;
  }
  .lightbox-content {
    display: block;
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
  .lightbox-close {
    position: absolute;
    top: -2rem;
    right: -2rem;
    background: none;
    border: none;
    color: white;
    font-size: 2.5rem;
    cursor: pointer;
  }
  .lightbox-prev,
  .lightbox-next {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background-color: rgba(0, 0, 0, 0.5);
    color: white;
    border: none;
    font-size: 2rem;
    cursor: pointer;
    padding: 0.5rem 1rem;
    z-index: 1001;
  }
  .lightbox-prev {
    left: -4rem;
  }
  .lightbox-next {
    right: -4rem;
  }
  .lightbox-counter {
    position: absolute;
    bottom: -2rem;
    left: 50%;
    transform: translateX(-50%);
    color: white;
    font-size: 1rem;
  }
  .responsive-table-wrapper {
    width: 100%;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  .responsive-video-wrapper {
    position: relative;
    padding-bottom: 56.25%;
    height: 0;
    overflow: hidden;
    width: 100%;
  }
  .responsive-video-wrapper iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
  /* --- Tabs --- */
  .tab-buttons {
    display: flex;
    border-bottom: 2px solid #eee;
  }
  .tab-buttons button {
    padding: 10px 15px;
    border: none;
    background-color: transparent;
    cursor: pointer;
    font-size: 1rem;
    color: #888;
    border-bottom: 2px solid transparent;
    transform: translateY(2px);
  }
  .tab-buttons button.active {
    color: #333;
    font-weight: bold;
    border-bottom-color: #333;
  }
  .tab-panels > div {
    display: none;
    padding: 20px 0;
  }
  .tab-panels > div.active {
    display: block;
  }
  /* --- Accordion --- */
  .accordion-item {
    border-bottom: 1px solid #eee;
  }
  .accordion-item [data-accordion-trigger] {
    width: 100%;
    text-align: left;
    background: none;
    border: none;
    font-size: 1.1rem;
    padding: 15px 5px;
    cursor: pointer;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .accordion-item [data-accordion-trigger]::after {
    content: '+';
    font-size: 1.5rem;
    font-weight: lighter;
    transition: transform 0.2s ease-in-out;
  }
  .accordion-item.open [data-accordion-trigger]::after {
    transform: rotate(45deg);
  }
  .accordion-item [data-accordion-content] {
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease-in-out;
    padding: 0 10px;
  }
  .accordion-item [data-accordion-content] p {
    padding-bottom: 15px;
  }
  /* --- Scroll Animation --- */
  [data-component="scroll-fade-in"] {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.5s ease-out, transform 0.5s ease-out;
  }
  [data-component="scroll-fade-in"].is-visible {
    opacity: 1;
    transform: translateY(0);
  }
`;

// --- 타입 정의 ---
// 각 초기화 함수는 DOM 요소를 인자로 받고, 필요시 클린업 함수를 반환합니다.
type Initializer = (element: HTMLElement) => (() => void) | void;
type Initializers = {
  [key: string]: Initializer;
};

// --- 유틸리티 함수 ---
/**
 * 여러 개의 클린업 함수를 하나로 묶어주는 헬퍼 함수
 * @param cleanups - 클린업 함수들의 배열
 * @returns 단일 클린업 함수
 */
const combineCleanups = (cleanups: (((() => void) | void) | void)[]) => {
  return () => {
    cleanups.forEach((cleanup) => {
      if (typeof cleanup === "function") {
        cleanup();
      }
    });
  };
};

// --- 초기화 로직 ---
const initializers: Initializers = {
  /**
   * 여러 이미지를 라이트박스 갤러리로 만듭니다.
   * data-component="gallery-lightbox" 속성이 있는 컨테이너에 적용됩니다.
   */
  "gallery-lightbox": (element) => {
    const images = Array.from(
      element.querySelectorAll<HTMLImageElement>("img")
    );
    if (images.length === 0) return;

    const body = document.body;
    let overlay: HTMLDivElement | null = null;
    let currentImageIndex = 0;

    const showImage = (index: number) => {
      if (!overlay) return;
      currentImageIndex = index;
      const content = overlay.querySelector(
        ".lightbox-content"
      ) as HTMLImageElement;
      if (content) {
        content.src = images[index].src;
      }
      const counter = overlay.querySelector(".lightbox-counter");
      if (counter) {
        counter.textContent = `${index + 1} / ${images.length}`;
      }
    };

    const createLightbox = (clickedIndex: number) => {
      overlay = document.createElement("div");
      overlay.className = "lightbox-overlay";
      overlay.innerHTML = `
        <div class="lightbox-backdrop"></div>
        <div class="lightbox-container">
          <img src="${images[clickedIndex].src}" class="lightbox-content" />
          <div class="lightbox-counter">${clickedIndex + 1} / ${
        images.length
      }</div>
          <button class="lightbox-close">&times;</button>
          ${
            images.length > 1
              ? '<button class="lightbox-prev"><</button><button class="lightbox-next">></button>'
              : ""
          }
        </div>
      `;
      body.appendChild(overlay);
      body.style.overflow = "hidden";

      overlay
        .querySelector(".lightbox-close")
        ?.addEventListener("click", destroyLightbox);
      overlay
        .querySelector(".lightbox-backdrop")
        ?.addEventListener("click", destroyLightbox);
      overlay
        .querySelector(".lightbox-next")
        ?.addEventListener("click", () =>
          showImage((currentImageIndex + 1) % images.length)
        );
      overlay
        .querySelector(".lightbox-prev")
        ?.addEventListener("click", () =>
          showImage((currentImageIndex - 1 + images.length) % images.length)
        );
    };

    const destroyLightbox = () => {
      if (overlay) {
        body.removeChild(overlay);
        overlay = null;
      }
      body.style.overflow = "";
    };

    const handleClick = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.tagName === "IMG") {
        const index = images.findIndex((img) => img === target);
        if (index !== -1) {
          createLightbox(index);
        }
      }
    };

    element.addEventListener("click", handleClick);

    return () => {
      element.removeEventListener("click", handleClick);
      destroyLightbox(); // 컴포넌트 언마운트 시 라이트박스 닫기
    };
  },

  /**
   * 테이블을 감싸서 반응형으로 만듭니다.
   * data-component="responsive-table" 속성이 있는 컨테이너에 적용됩니다.
   */
  "responsive-table": (element) => {
    const table = element.querySelector("table");
    if (!table) return;

    const wrapper = document.createElement("div");
    wrapper.className = "responsive-table-wrapper";
    table.parentNode?.insertBefore(wrapper, table);
    wrapper.appendChild(table);

    // 클린업: 원상복구 (필요한 경우)
    return () => {
      wrapper.parentNode?.insertBefore(table, wrapper);
      wrapper.parentNode?.removeChild(wrapper);
    };
  },

  /**
   * 비디오(iframe)를 반응형으로 만듭니다.
   * data-component="responsive-video" 속성이 있는 컨테이너에 적용됩니다.
   */
  "responsive-video": (element) => {
    const iframes = element.querySelectorAll("iframe");
    iframes.forEach((iframe) => {
      const wrapper = document.createElement("div");
      wrapper.className = "responsive-video-wrapper";
      iframe.parentNode?.insertBefore(wrapper, iframe);
      wrapper.appendChild(iframe);
    });
  },

  /**
   * 코드 블록에 구문 강조를 적용합니다.
   * highlight.js 라이브러리가 필요합니다. (npm install highlight.js)
   * 그리고 globals.css 같은 전역 CSS 파일에 highlight.js 테마를 import 해야 합니다.
   * 예: import 'highlight.js/styles/github-dark.css';
   *
   * 사용법: <pre data-component="code-highlight"><code class="language-javascript">...</code></pre>
   */

  "code-highlight": (element) => {
    // highlight.js가 로드되었는지 확인
    if (typeof window.hljs === "undefined") {
      console.warn("highlight.js is not loaded. Please install and import it.");
      return;
    }
    const hljsApi = window.hljs;
    if (!hljsApi) return;

    // pre > code 구조를 찾아 하이라이팅
    const codeBlock = element.querySelector("code");
    if (codeBlock) {
      hljsApi.highlightElement(codeBlock);
    } else {
      // pre 태그 자체에 적용
      hljsApi.highlightElement(element);
    }
  },

  /**
   * Swiper.js를 사용하여 슬라이더를 초기화합니다.
   * swiper 라이브러리가 필요합니다. (npm install swiper)
   * 전역 CSS에 스타일을 import 해야 합니다. (import 'swiper/css';)
   *
   * 사용법: <div data-component="slider" class="swiper">...</div>
   */

  slider: (element) => {
    // Swiper가 로드되었는지 확인
    // import Swiper from 'swiper'; // 파일 상단에서 import 필요
    if (typeof Swiper === "undefined") {
      console.warn("Swiper is not loaded. Please install and import it.");
      return;
    }
    const elementWithSwiper = element as HTMLElement & { swiper?: Swiper };
    if (elementWithSwiper.swiper) return; // 중복 초기화 방지

    const swiper = new Swiper(element, {
      loop: true,
      slidesPerView: 1,
      // ...기타 Swiper 옵션
    });

    // 컴포넌트 언마운트 시 Swiper 인스턴스 파괴
    return () => swiper.destroy();
  },

  tabs: (element) => {
    const buttons = element.querySelectorAll("[data-tab-id]");
    const panels = element.querySelectorAll("[data-tab-panel]");

    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // data-tab-id 속성이 있는 버튼이 아니면 무시
      if (!target || !target.dataset.tabId) return;

      const targetId = target.dataset.tabId;

      // 모든 버튼과 패널을 비활성화
      buttons.forEach((btn) => btn.classList.remove("active"));
      panels.forEach((panel) => panel.classList.remove("active"));

      // 클릭된 버튼과 그에 맞는 패널을 활성화
      target.classList.add("active");
      const targetPanel = element.querySelector(
        `[data-tab-panel="${targetId}"]`
      );
      if (targetPanel) {
        targetPanel.classList.add("active");
      }
    };

    element.addEventListener("click", handleClick);

    // 클린업 함수: 컴포넌트가 사라질 때 이벤트 리스너 제거
    return () => {
      element.removeEventListener("click", handleClick);
    };
  },

  accordion: (element) => {
    const items = element.querySelectorAll(".accordion-item");

    const handleClick = (e: MouseEvent) => {
      const trigger = (e.target as HTMLElement).closest(
        "[data-accordion-trigger]"
      );
      if (!trigger) return;

      const item = trigger.closest(".accordion-item");
      if (!item) return;

      const content = item.querySelector(
        "[data-accordion-content]"
      ) as HTMLElement;
      const isOpen = item.classList.contains("open");

      // 옵션: 하나만 열리게 하려면 아래 주석 해제
      items.forEach((i) => {
        if (i !== item) {
          // 현재 클릭된 아이템이 아닌 다른 아이템만 닫기
          i.classList.remove("open");
          (
            i.querySelector("[data-accordion-content]") as HTMLElement
          ).style.maxHeight = "";
        }
      });

      if (isOpen) {
        item.classList.remove("open");
        content.style.maxHeight = ""; // Reset maxHeight to an empty string
      } else {
        item.classList.add("open");
        content.style.maxHeight = content.scrollHeight + "px";
      }
    };

    element.addEventListener("click", handleClick);

    return () => {
      element.removeEventListener("click", handleClick);
    };
  },

  "scroll-fade-in": (element) => {
    // IntersectionObserver 지원 여부 확인
    if (!("IntersectionObserver" in window)) {
      // 지원 안하는 브라우저에서는 그냥 보이게 처리
      element.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          // 화면에 요소가 교차(보이기 시작)하면
          if (entry.isIntersecting) {
            element.classList.add("is-visible");
            // 한 번 보인 후에는 더 이상 감시할 필요가 없으므로 관찰 중지
            observerInstance.unobserve(element);
          }
        });
      },
      {
        rootMargin: "0px 0px -50px 0px", // 화면 하단에서 50px 위에 있을 때 미리 로드
      }
    );

    // 요소 관찰 시작
    observer.observe(element);

    // 클린업 함수: 컴포넌트가 사라질 때 관찰자 연결 해제
    return () => {
      observer.disconnect();
    };
  },
};

/**
 * HTML 문자열을 받아 동적 컴포넌트(갤러리, 비디오 등)를 초기화하는 훅
 * @param htmlContent - 서버로부터 받은 HTML 문자열
 */
export const useEnhancedHtml = (htmlContent: string | null | undefined) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 이미 스타일 태그가 있는지 확인하여 중복 주입 방지
    const existingStyleTag = document.getElementById("enhanced-html-styles");
    if (existingStyleTag) return;

    const styleTag = document.createElement("style");
    styleTag.id = "enhanced-html-styles";
    styleTag.innerHTML = enhancedHtmlStyles;
    document.head.appendChild(styleTag);

    // 컴포넌트가 언마운트될 때 스타일 태그 제거
    // 주의: 애플리케이션에 이 훅을 사용하는 컴포넌트가 여러 개 있을 경우,
    // 마지막 컴포넌트가 언마운트될 때만 제거하도록 참조 카운팅이 필요할 수 있습니다.
    // 하지만 대부분의 SPA에서는 한 번 주입하고 제거하지 않아도 큰 문제가 없습니다.
    return () => {
      // 만약 엄격하게 관리하고 싶다면 아래 주석을 해제하세요.
      // const tagToRemove = document.getElementById("enhanced-html-styles");
      // if (tagToRemove) {
      //   document.head.removeChild(tagToRemove);
      // }
    };
  }, []); // 이 useEffect는 한 번만 실행되면 됩니다.

  useEffect(() => {
    const container = contentRef.current;
    if (!container || !htmlContent) return;

    const elements =
      container.querySelectorAll<HTMLElement>("[data-component]");

    const cleanupTasks = Array.from(elements).map((element) => {
      const componentType = element.dataset.component;
      if (componentType && initializers[componentType]) {
        try {
          return initializers[componentType](element);
        } catch (error) {
          console.error(
            `Failed to initialize component: ${componentType}`,
            error
          );
        }
      }
    });

    const cleanup = combineCleanups(cleanupTasks);

    return () => {
      cleanup();
    };
  }, [htmlContent]);

  return contentRef;
};
