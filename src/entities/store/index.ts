export * from "./api/store";

export * from "./model/useInfiniteStoreRequests";

export { default as DetailedStoreListItem } from "./ui/DetailedStoreListItem";
export { default as StoreCard } from "./ui/StoreCard";
export { default as StoreInsightCard } from "./ui/StoreInsightCard";
export { default as StoreListItem } from "./ui/StoreListItem";

export * from "./types";

// ERROR: build 오류(StoreItem 정의 되지 않음)
export interface StoreItem {
  id: number;
  name: string;
  address: string;
  phone: string;
  thumbnail: string;
  snsLinks: string[];
  content: string;
  infoStoreCategory: {
    value: string;
  }[];
}
