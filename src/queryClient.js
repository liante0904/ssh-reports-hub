import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 백엔드 /recent·/search Redis 캐시 TTL(120초)과 맞춰 탭 전환 시 불필요한 재요청을 줄인다.
      staleTime: 120_000,
      gcTime: 5 * 60_000,
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});
