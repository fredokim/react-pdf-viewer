import { useRef, useCallback } from 'react';

type OverlayMap = Record<string, HTMLDivElement | null>;

/**
 * overlay 엘리먼트들을 key로 접근할 수 있게 보관하는 훅
 * - overlayRefs.current[key] 로 직접 접근해도 되고
 * - overlayRefs.register(key) 를 ref 콜백으로 써도 됨
 */
export function useOverlayRefs() {
  const mapRef = useRef<OverlayMap>({});

  const register = useCallback(
    (key: string) => (el: HTMLDivElement | null) => {
      if (el) {
        mapRef.current[key] = el;
      } else {
        // 언마운트 시 정리
        delete mapRef.current[key];
      }
    },
    []
  );

  const get = useCallback(
    (key: string) => mapRef.current[key] ?? null,
    []
  );

  const clear = useCallback(() => {
    mapRef.current = {};
  }, []);

  // ref처럼 쓰되 헬퍼도 같이 노출
  return Object.assign(mapRef, { register, get, clear });
}

export type UseOverlayRefsReturn = ReturnType<typeof useOverlayRefs>;
