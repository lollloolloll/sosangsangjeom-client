import { Store } from "@/entities/store";
import { useEffect, useState } from "react";

const STORAGE_KEY = "recentViewedStores";
const MAX_ITEMS = 10;

interface StoreCompact {
  id: number;
  name: string;
  thumbnail?: string;
  address: string;
}

/**
 * 최근 본 상점 목록을 localStorage에 저장하고 관리하는 커스텀 훅
 *
 * - 최근 본 상점 리스트 불러오기
 * - 새로운 상점 추가하기 (중복 제거 + 최신순 정렬)
 * - 전체 삭제
 */
export const useRecentViewedStores = () => {
  const [stores, setStores] = useState<StoreCompact[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setStores(JSON.parse(stored));
      }
    } catch (err) {
      console.error("최근 본 상점 불러오기 실패:", err);
    }
  }, []);

  const addStore = (store: Store) => {
    const compact = {
      id: store.id,
      name: store.name,
      thumbnail: store.thumbnail || undefined,
      address: store.address || "",
    };
    const updated = [compact, ...stores.filter((s) => s.id !== store.id)].slice(
      0,
      MAX_ITEMS
    );

    setStores(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const clearStores = () => {
    setStores([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return { stores, addStore, clearStores };
};
