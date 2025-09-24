import { useEnhancedHtml } from "@/shared";
import clsx from "clsx";

interface Props {
  html: string;
  className?: string;
}

/**
 * CKEditor 등에서 생성된 HTML 문자열을 렌더링하고,
 * useEnhancedHtml 훅을 통해 동적인 기능(예: 라이트박스)을 적용하는 컴포넌트입니다.
 * Tailwind Typography를 적용하려면 className="prose"를 전달해주세요.
 *
 * CKEditor 등에서 생성된 HTML을 SSR + hydration으로 렌더링합니다.
 * className="prose"를 전달하면 Tailwind Typography가 적용됩니다.
 **/

export default function EnhancedHtmlViewer({ html, className }: Props) {
  const contentRef = useEnhancedHtml(html);

  return (
    <div
      ref={contentRef}
      className={clsx("enhanced-html-content", className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
