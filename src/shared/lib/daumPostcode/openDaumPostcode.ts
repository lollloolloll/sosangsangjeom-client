import { DaumPostcodeResult } from "./types";

/**
 * 주소 검색 팝업을 실행하고, 주소 선택 결과를 콜백 함수로 반환하는 함수
 */
export const openDaumPostcode = (
  onComplete: (data: DaumPostcodeResult) => void
) => {
  if (!window.daum || !window.daum.Postcode) {
    alert("주소 검색 기능을 불러오는 중입니다. 잠시 후 다시 시도해주세요.");
    return;
  }
  new window.daum.Postcode({
    // 주소가 선택되었을 때 호출되는 콜백
    oncomplete: function (data: DaumPostcodeResult) {
      const { address, zonecode, buildingName } = data; // 필요한 필드만 추출
      onComplete({
        address,
        zonecode,
        buildingName,
      });
    },
  }).open();
};
