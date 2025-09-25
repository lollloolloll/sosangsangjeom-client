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
  /* --- 전체 패키지 레이아웃 --- */
  .collaboration-package {
    background-color: white;
    border-radius: 25px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
    margin: 0 auto;
    max-width: 500px;
    overflow: hidden;
  }
  .package-header {
    background: linear-gradient(135deg, #ff8a8a, #ff6b6b);
    color: white;
    padding: 30px 20px;
    text-align: center;
  }
  .package-header h1 {
    font-size: 28px;
    margin: 0 0 10px;
  }
  .package-header .subtitle {
    font-size: 16px;
    opacity: 0.9;
    margin: 0;
  }
  .package-header .platform-badge {
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 20px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    display: inline-block;
    font-size: 12px;
    margin-top: 15px;
    padding: 8px 16px;
  }
  .package-body {
    padding: 35px 30px;
  }
  .intro-text {
    color: #555;
    font-size: 15px;
    line-height: 1.6;
    margin-bottom: 35px;
    text-align: center;
  }

  /* --- 공용 컴포넌트 스타일 --- */
  .highlight-box {
    background: linear-gradient(135deg, #ff8a8a, #ff6b6b);
    border-radius: 15px;
    color: white;
    margin-bottom: 35px;
    padding: 25px;
    text-align: center;
  }
  .highlight-box h2, .highlight-box h3 {
    color: white;
    font-size: 20px;
    margin: 0 0 15px;
  }
  .highlight-box p {
    font-size: 14px;
    line-height: 1.6;
    margin: 0;
    opacity: 0.95;
  }
  .info-box.accent {
    background-color: #ffeaa7;
    color: #333;
    border-radius: 15px;
    padding: 20px;
    text-align: center;
    margin: 20px 0;
  }
  .panel-title {
    display: flex;
    align-items: center;
    font-size: 20px;
    color: #333;
    margin: 20px 0;
  }
  .panel-title .icon {
    font-size: 24px;
    margin-right: 10px;
  }

  /* --- 탭 컴포넌트 --- */
  .tabs-component {
    margin-bottom: 35px;
  }
  .tab-buttons {
    display: flex;
    gap: 5px;
    background-color: #f8f9fa;
    border-radius: 15px;
    padding: 5px;
    margin-bottom: 20px;
  }
  .tab-buttons button {
    flex: 1;
    padding: 12px 8px;
    font-size: 14px;
    color: #666;
    background-color: transparent;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  .tab-buttons button.active {
    background-color: white;
    color: #ff6b6b;
    font-weight: bold;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  }
  .tab-panels [data-tab-panel] {
    display: none;
    animation: fadeIn 0.5s;
  }
  .tab-panels [data-tab-panel].active {
    display: block;
  }

  /* --- 탭 패널 내부 요소들 --- */
  .product-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    margin-bottom: 20px;
  }
  .product-item {
    background-color: #f8f9fa;
    border-radius: 15px;
    padding: 20px 15px;
    text-align: center;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  .product-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.05);
  }
  .product-item .icon.large {
    display: block;
    font-size: 30px;
    margin-bottom: 10px;
  }
  .product-item strong {
    display: block;
    color: #333;
    font-size: 14px;
    margin-bottom: 5px;
  }
  .product-item small {
    color: #888;
    font-size: 12px;
  }

  .step-list {
    list-style: none;
    padding: 0;
    margin: 20px 0;
    display: grid;
    gap: 15px;
  }
  .step-list li {
    display: flex;
    align-items: center;
    background-color: #f8f9fa;
    border-radius: 12px;
    padding: 15px;
    font-size: 14px;
  }
  .step-list li::before {
    content: counter(step-counter);
    counter-increment: step-counter;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #ff6b6b;
    color: white;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    font-size: 14px;
    font-weight: bold;
    margin-right: 15px;
    flex-shrink: 0;
  }
  .tabs-component {
    counter-reset: step-counter;
  }

  /* --- CTA (Call To Action) --- */
  .call-to-action {
    text-align: center;
    padding: 20px 0;
  }
  .cta-message {
    color: #ff6b6b;
    font-size: 18px;
    line-height: 1.4;
    margin-bottom: 20px;
  }
  .cta-button {
    background-color: #ff6b6b;
    color: white;
    font-size: 16px;
    padding: 15px 40px;
    border: none;
    border-radius: 50px;
    box-shadow: 0 10px 30px rgba(255, 107, 107, 0.3);
    cursor: pointer;
    transition: transform 0.2s;
  }
  .cta-button:hover {
    transform: scale(1.05);
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

// --- 타입 정의 ---
// 각 초기화 함수는 DOM 요소를 인자로 받고, 필요시 클린업 함수를 반환합니다.
type Initializer = (element: HTMLElement) => (() => void) | void;
type Initializers = {
  [key: string]: Initializer;
};

// 탭 컨테이너에 초기화 여부를 표시하기 위한 사용자 정의 타입
type TabsInitializedElement = HTMLElement & { _tabsInitialized?: boolean };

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
    console.log("Tabs initializer called on element:", element);

    const buttons = element.querySelectorAll("[data-tab-id]");
    const panels = element.querySelectorAll("[data-tab-panel]");

    console.log("Found buttons:", buttons.length, "panels:", panels.length);

    // 기존 이벤트 리스너 제거 (중복 방지)
    if ((element as TabsInitializedElement)._tabsInitialized) {
      console.log("Tabs already initialized on this element, skipping...");
      return;
    }

    const handleClick = (e: MouseEvent) => {
      console.log("Tab click detected:", e.target);
      const target = e.target as HTMLElement;

      if (!target || !target.dataset.tabId) {
        console.log("Not a tab button, ignoring");
        return;
      }

      console.log("Processing tab click for:", target.dataset.tabId);
      const targetId = target.dataset.tabId;

      // 모든 버튼과 패널을 비활성화
      buttons.forEach((btn) => {
        btn.classList.remove("active");
        console.log("Removed active from button:", btn);
      });
      panels.forEach((panel) => {
        panel.classList.remove("active");
        console.log("Removed active from panel:", panel);
      });

      // 클릭된 버튼과 그에 맞는 패널을 활성화
      target.classList.add("active");
      const targetPanel = element.querySelector(
        `[data-tab-panel="${targetId}"]`
      );
      if (targetPanel) {
        targetPanel.classList.add("active");
        console.log("Activated panel:", targetPanel);
      } else {
        console.error("Panel not found for tab:", targetId);
      }
    };

    element.addEventListener("click", handleClick);
    (element as TabsInitializedElement)._tabsInitialized = true;

    console.log("Tab event listener attached to:", element);

    return () => {
      element.removeEventListener("click", handleClick);
      (element as TabsInitializedElement)._tabsInitialized = false;
      console.log("Tab cleanup completed");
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

    // ✨ 1. 클린업 함수를 담을 변수를 외부 스코프에 선언합니다.
    let cleanup = () => {};

    const timerId = setTimeout(() => {
      // 이미 초기화된 경우 스킵
      if (container.hasAttribute("data-enhanced-initialized")) {
        return;
      }

      const cleanupTasks: ((() => void) | void)[] = [];

      // --- 기존의 초기화 로직 (elements.forEach, autoDetectors.forEach)은 그대로 여기에 둡니다 ---
      const elements =
        container.querySelectorAll<HTMLElement>("[data-component]");
      const autoDetectors = [
        // ... (autoDetectors 배열 정의)
        {
          selector: "[data-tab-id]",
          component: "tabs",
          getContainer: (firstElement: Element) => {
            return (
              firstElement.closest(".tab-buttons")?.parentElement ||
              firstElement.parentElement ||
              container
            );
          },
        },
        // ... (다른 autoDetectors)
      ];

      elements.forEach((element) => {
        const componentType = element.dataset.component;
        if (componentType && initializers[componentType]) {
          try {
            const cleanupTask = initializers[componentType](element);
            cleanupTasks.push(cleanupTask);
          } catch (error) {
            console.error(
              `Failed to initialize component: ${componentType}`,
              error
            );
          }
        }
      });

      autoDetectors.forEach(({ selector, component, getContainer }) => {
        const foundElements = container.querySelectorAll(selector);
        if (foundElements.length > 0 && initializers[component]) {
          const targetContainer = getContainer(foundElements[0]);
          if (
            !targetContainer.hasAttribute("data-component") &&
            !targetContainer.hasAttribute("data-auto-component")
          ) {
            console.log(`Auto-initializing ${component} component`);
            try {
              const cleanupTask = initializers[component](
                targetContainer as HTMLElement
              );
              cleanupTasks.push(cleanupTask);
              targetContainer.setAttribute("data-auto-component", component);
            } catch (error) {
              console.error(
                `Failed to auto-initialize component: ${component}`,
                error
              );
            }
          }
        }
      });
      // --- 여기까지 초기화 로직 ---

      // ✨ 2. 모든 초기화가 끝난 후, 생성된 클린업 함수들을 하나로 합쳐서 외부 변수에 할당합니다.
      cleanup = combineCleanups(cleanupTasks);

      // 초기화 완료 마킹
      container.setAttribute("data-enhanced-initialized", "true");
    }, 0); // DOM 렌더링이 완료될 시간을 벌어줍니다.

    // ✨ 3. useEffect의 클린업 함수입니다.
    return () => {
      // 컴포넌트가 사라질 때 예약된 setTimeout을 취소하고 (만약 아직 실행되지 않았다면),
      // 생성된 클린업 함수를 실행합니다.
      clearTimeout(timerId);
      console.log("Cleaning up enhanced HTML features...");
      cleanup(); // 여기서 올바르게 채워진 클린업 함수가 실행됩니다.

      if (container) {
        container.removeAttribute("data-enhanced-initialized");
        container.querySelectorAll("[data-auto-component]").forEach((el) => {
          el.removeAttribute("data-auto-component");
        });
      }
    };
  }, [htmlContent]);

  return contentRef;
};
