import { useFetch } from "@/hooks/fetch.hooks";
import { iResponse, Movie } from "@/types/common";
import { useQuery } from "@tanstack/react-query";

interface requestParams {
  search?: string;
  enabled?: boolean;
  id?: string;
}

export const useGetMoviesQuery = ({ search, enabled, id }: requestParams) => {
  const { api } = useFetch();

  return useQuery<iResponse | Movie>({
    queryKey: ["movies", search], // search in key so it refetches when search changes
    queryFn: async () => {
      const response: iResponse | Movie = await api.get(``, {
        params: { t: search, i: id }, // send search query
      });
      return response;
    },
    enabled: enabled, // only fetch when search is not empty (optional)
  });
};
