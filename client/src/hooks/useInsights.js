import { useQuery } from "@tanstack/react-query";

import { getInsights } from "../services/insightService";

export function useInsights() {
  return useQuery({
    queryKey: ["insights"],

    queryFn: getInsights,

    staleTime: 1000 * 60 * 5,

    refetchOnWindowFocus: false,

    retry: 1,
  });
}