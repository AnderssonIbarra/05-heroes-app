import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { MemoryRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero";
import { HomePage } from "./HomePage";
import { FavoriteHeroProvider } from "@/heroes/context/FavoriteHeroContext";

vi.mock("@/heroes/hooks/usePaginatedHero");

const mockUsePaginateHero = vi.mocked(usePaginatedHero);

mockUsePaginateHero.mockReturnValue({
  data: [],
  isLoading: false,
  isError: false,
  isSuccess: true,
} as unknown as ReturnType<typeof usePaginatedHero>);

const queryClient = new QueryClient();

const renderHomePage = (initialEntries: string[] = ["/"]) => {
  return render(
    <MemoryRouter initialEntries={initialEntries}>
      <FavoriteHeroProvider>
        <QueryClientProvider client={queryClient}>
          <HomePage />
        </QueryClientProvider>
      </FavoriteHeroProvider>
    </MemoryRouter>
  );
};

describe("HomePage", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });
  test("should render HomePage with default values", () => {
    const { container } = renderHomePage();
    expect(container).toMatchSnapshot();
  });

  test("should call usePaginateHero with default value", () => {
    renderHomePage();
    expect(mockUsePaginateHero).toHaveBeenCalledWith(1, 6, "all");
  });

  test("should call usePaginateHero with custom query params", () => {
    renderHomePage(["/?page=2&limit=10&category=villains"]);
    expect(mockUsePaginateHero).toHaveBeenCalledWith(2, 10, "villains");
  });

  test("should called usePaginateHero with default page and same limit on tab clicked", () => {
    renderHomePage(["/?tab=favorites&page=2&limit=10"]);

    const [, , , villainsTab] = screen.getAllByRole("tab");
    fireEvent.click(villainsTab);

    expect(mockUsePaginateHero).toHaveBeenCalledWith(1, 10, "villain");
  });
});
