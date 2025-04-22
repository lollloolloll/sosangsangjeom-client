export interface DaumPostcodeResult {
  address: string; // 도로명 주소
  zonecode: string;  // 우편번호
  buildingName: string; // 건물명 (아파트 등)
}

declare global {
  interface Window {
    daum: {
      Postcode: new (options: {
        oncomplete: (data: { address: string; zonecode: string; buildingName: string }) => void;
      }) => {
        open: () => void;
      };
    };
  }
}