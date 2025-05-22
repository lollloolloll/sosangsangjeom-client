import { useState, useEffect } from "react";

/**
 * 공통 로컬스토리지 상태 유지 훅
 * - 지정한 key로 localStorage에 데이터를 저장하고 불러옵니다.
 * - 초기 렌더 시 localStorage에 저장된 값을 불러와 상태에 반영합니다.
 * - 상태가 변경되면 localStorage에 자동으로 동기화됩니다.
 */
export function usePersistentState<T>(
  key: string,
  defaultValue: T
): [T, (value: T) => void, boolean] {
  const [state, setState] = useState<T>(defaultValue);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(key);
    if (stored !== null) {
      try {
        setState(JSON.parse(stored));
      } catch {
        localStorage.removeItem(key);
      }
    }
    setIsReady(true);
  }, [key]);

  const update = (value: T) => {
    localStorage.setItem(key, JSON.stringify(value));
    setState(value);
  };

  return [state, update, isReady];
}
