import { useQuery } from "@tanstack/react-query";
import { getInsights } from "../api/insightService";

export const useInsights = () => {
  return useQuery({
    queryKey: ["insights"],
    queryFn: getInsights,
  });
};