import { useQuery } from "@tanstack/react-query";
import { aggregateSearch } from "../providers";

export function useSearchTracks(query: string) {
  return useQuery({
    queryKey: ["search", query],
    queryFn: () => aggregateSearch({ query, limit: 20 }),
    enabled: query.trim().length > 1,
    staleTime: 1000 * 60 * 5,
  });
}
