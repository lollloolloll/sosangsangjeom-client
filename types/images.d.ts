// src/types/images.d.ts

// SVG 파일을 '?url' 접미사와 함께 import할 때의 타입을 정의합니다.
// 이 경우, 모듈의 기본 내보내기(default export)는 문자열(string) 타입입니다.
declare module "*.svg?url" {
  const content: string;
  export default content;
}

// SVG 파일을 React 컴포넌트로 import할 때의 타입을 정의합니다.
// (@svgr/webpack 설정이 되어 있을 때 필요합니다)
declare module "*.svg" {
  import * as React from "react";
  export const ReactComponent: React.FunctionComponent<
    React.SVGProps<SVGSVGElement>
  >;
  const src: string;
  export default src;
}
