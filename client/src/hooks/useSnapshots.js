import { useQuery } from "@tanstack/react-query";

import { getSnapshots } from "@/api/snapshotService";

export function useSnapshots() {
  return useQuery({
    queryKey: ["snapshots"],

    queryFn: getSnapshots,

    staleTime: 1000 * 60 * 5,

    refetchOnWindowFocus: false,

    retry: 1,
  });
}