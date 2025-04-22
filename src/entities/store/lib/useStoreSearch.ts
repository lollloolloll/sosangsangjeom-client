import { useEffect, useState } from "react";
import { StoreItem } from "@/mocks/storeMock";
import { getStore } from "@/entities/auth";
import { ResultStoreItem } from "@/entities/store";

export const useStoreSearch = (searchValue: string) => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<ResultStoreItem[]>([]);

  useEffect(() => {
    const fetch = async () => {
      if (!searchValue.trim()) return;

      setLoading(true);
      try {
        const res = await getStore(searchValue, 1, 10);
        const extracted = res.map((item: StoreItem) => ({
          storeId: item.storeId,
          name: item.name,
          address: item.address,
          // thumbnail: item.thumbnail,
          businessType: item.businessType,
        }));
        setResults(extracted);
      } catch (err) {
        console.error("상점 검색 실패:", err);
        setResults([]);
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(fetch, 400);
    return () => clearTimeout(timeout);
  }, [searchValue]);

  return { results, loading };
};
