export const copyToClipboard = async (text: string) => {
  if (!navigator.clipboard) {
    console.warn("지원하지 않는 기기입니다");
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    console.log("클립보드 복사 성공:", text);
  } catch (err) {
    console.error("클립보드 복사 실패:", err);
  }
};
