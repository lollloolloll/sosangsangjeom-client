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
    console.log(
      "[DEBUG] 4. `initializers.tabs` function CALLED with element:",
      element
    );
    const buttons = element.querySelectorAll("[data-tab-id]");
    const panels = element.querySelectorAll("[data-tab-panel]");

    console.log(
      `[DEBUG] 5. Found ${buttons.length} buttons and ${panels.length} panels.`
    );

    if (buttons.length === 0 || panels.length === 0) {
      console.warn("Tab elements not found inside:", element);
      return;
    }

    const handleClick = (e: MouseEvent) => {
      console.log("[DEBUG] 6. handleClick TRIGGERED!", {
        eventTarget: e.target,
      });
      const target = e.target as HTMLElement;
      // ✨ 핵심: 클릭된 요소 또는 그 부모 중에서 [data-tab-id]를 가진 버튼을 찾습니다.
      const tabButton = target.closest<HTMLElement>("[data-tab-id]");

      // 버튼을 찾지 못했다면 아무것도 하지 않습니다.
      if (!tabButton) {
        console.log("[DEBUG] 7. Click was not on a tab button. Ignoring.");
        return;
      }
      console.log("[DEBUG] 7. Found tabButton:", tabButton);
      const targetId = tabButton.dataset.tabId;
      console.log(`[DEBUG] 8. Target tab ID is: "${targetId}"`);

      // 모든 버튼과 패널을 비활성화
      buttons.forEach((btn) => {
        btn.classList.remove("active");
      });
      panels.forEach((panel) => {
        panel.classList.remove("active");
      });

      // 클릭된 버튼과 그에 맞는 패널을 활성화
      tabButton.classList.add("active"); // 'target' 대신 'tabButton'을 사용합니다.
      const targetPanel = element.querySelector(
        `[data-tab-panel="${targetId}"]`
      );
      if (targetPanel) {
        targetPanel.classList.add("active");
        console.log("[DEBUG] 9. Successfully activated panel:", targetPanel);
      } else {
        console.error(`Tab panel with id "${targetId}" not found.`);
        console.error(`[DEBUG] ERROR: Panel for ID "${targetId}" not found!`);
      }
    };

    element.addEventListener("click", handleClick);
    console.log(
      "[DEBUG] Event listener for 'click' ADDED to element:",
      element
    );

    // 중복 초기화 방지를 위한 마킹 (선택적이지만 좋은 습관입니다)
    if ((element as TabsInitializedElement)._tabsInitialized) return;
    (element as TabsInitializedElement)._tabsInitialized = true;

    // 클린업 함수: 컴포넌트가 사라질 때 이벤트 리스너를 제거합니다.
    return () => {
      element.removeEventListener("click", handleClick);
      console.log(
        "[DEBUG] Event listener for 'click' REMOVED from element:",
        element
      );
      (element as TabsInitializedElement)._tabsInitialized = false;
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
    const existingStyleTag = document.getElementById("enhanced-html-styles");
    if (existingStyleTag) return;

    const styleTag = document.createElement("style");
    styleTag.id = "enhanced-html-styles";
    styleTag.innerHTML = enhancedHtmlStyles;
    document.head.appendChild(styleTag);

    return () => {
      // 필요시 스타일 제거
    };
  }, []);

  useEffect(() => {
    const container = contentRef.current;
    if (!container || !htmlContent) {
      console.error("[DEBUG] Exit: container or htmlContent is missing.");
      return;
    }

    // 1) DOM 삽입
    container.innerHTML = htmlContent;

    // 2) 이벤트 리스너 추적 스토어
    const recordedListeners: Array<{
      target: EventTarget;
      type: string;
      listener: EventListenerOrEventListenerObject;
      options?: boolean | AddEventListenerOptions | undefined;
    }> = [];

    // 3) addEventListener 패치 (container 내부에 바인딩된 리스너만 기록)
    const origAdd = EventTarget.prototype.addEventListener;
    const patchedAdd = function (
      this: EventTarget,
      type: string,
      listener: EventListenerOrEventListenerObject,
      options?: boolean | AddEventListenerOptions
    ) {
      try {
        if (this instanceof Node && container.contains(this as Node)) {
          recordedListeners.push({ target: this, type, listener, options });
        }
      } catch {
        // 안전하게 무시
      }
      return origAdd.call(this, type, listener, options);
    };
    (EventTarget.prototype as any).addEventListener = patchedAdd;

    // 4) 인라인 스크립트만 찾아 실행 (외부 src는 없음 가정)
    const scriptNodes = Array.from(container.querySelectorAll("script"));
    scriptNodes.forEach((oldScript) => {
      // 외부 스크립트가 있다면 경고하고 건너뜀(당신의 경우 외부는 없다고 했으므로 대부분 인라인)
      if (oldScript.src) {
        console.warn("[DEBUG] 외부 스크립트 발견(무시):", oldScript.src);
        oldScript.parentNode?.removeChild(oldScript);
        return;
      }
      const newScript = document.createElement("script");
      // type/module 등 속성 복사
      if (oldScript.type) newScript.type = oldScript.type;
      if (oldScript.hasAttribute("nomodule")) newScript.setAttribute("nomodule", "");
      if (oldScript.async) newScript.async = true;
      if (oldScript.defer) newScript.defer = true;

      newScript.text = oldScript.textContent ?? "";
      oldScript.parentNode?.replaceChild(newScript, oldScript);
      // 브라우저가 새 스크립트를 파싱/실행합니다.
    });

    // 5) 복구 + cleanup 함수
    const restoreAddListener = () =>
      ((EventTarget.prototype as any).addEventListener = origAdd);

    const cleanup = () => {
      // addEventListener 원복
      restoreAddListener();
      // 기록된 리스너 제거
      for (const rec of recordedListeners) {
        try {
          (rec.target as EventTarget).removeEventListener(
            rec.type,
            rec.listener as EventListener,
            rec.options as any
          );
        } catch {
          // 무시
        }
      }
    };

    // 기존 setTimeout 기반 초기화(원래 로직 유지)
    const timerId = setTimeout(() => {

      const elementsToInitialize = container.querySelectorAll<HTMLElement>("[data-component]");

      const cleanupTasks: ((() => void) | void)[] = [];
      elementsToInitialize.forEach((element) => {
        const componentType = element.dataset.component;
        if (componentType && initializers[componentType]) {
          try {
            const cleanupTask = initializers[componentType](element);
            cleanupTasks.push(cleanupTask);
          } catch (error) {
            console.error(
              `[DEBUG] ERROR initializing component: ${componentType}`,
              error
            );
          }
        }
      });

      const initializersCleanup = combineCleanups(cleanupTasks);
      // merge cleanup
      (globalThis as any).__useEnhancedHtml_combinedCleanup = () => {
        initializersCleanup();
        cleanup();
      };

      container.setAttribute("data-enhanced-initialized", "true");
    }, 0);

    // Effect cleanup
    return () => {
      clearTimeout(timerId);
      try {
        // call merged cleanup if set, otherwise just cleanup
        const merged = (globalThis as any).__useEnhancedHtml_combinedCleanup;
        if (typeof merged === "function") {
          merged();
          delete (globalThis as any).__useEnhancedHtml_combinedCleanup;
        } else {
          cleanup();
        }
      } catch (err) {
        console.error("[DEBUG] Error in cleanup:", err);
      }

      if (container) {
        container.removeAttribute("data-enhanced-initialized");
      }
    };
  }, [htmlContent]);

  return contentRef;
};
