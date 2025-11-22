import { useQuery } from "@tanstack/react-query";
import { getHeroByPageAction } from "../actions/get-heroes-by-page.actions";

export const usePaginatedHero = (
  page: number,
  limit: number,
  category: string = "all"
) => {
  return useQuery({
    queryKey: ["heroes", { page, limit, category }],
    queryFn: () => getHeroByPageAction(+page, +limit, category),
    staleTime: 1000 * 60 * 5, // espera 5 minutos para hacer la petición de nuevo
  });
};
