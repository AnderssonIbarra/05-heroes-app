import { useQuery } from "@tanstack/react-query";
import { getHeroAction } from "../actions/get-hero.actions";

export const useHero = (idSlug: string) => {
  return useQuery({
    queryKey: ["heroes", { idSlug }],
    queryFn: () => getHeroAction(idSlug),
    retry: false,
  });
};
