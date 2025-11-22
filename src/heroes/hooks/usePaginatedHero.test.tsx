import { renderHook, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { tanStackCustomProvider } from "../helpers/tanStackCustomProvider";

import { usePaginatedHero } from "./usePaginatedHero";
import { getHeroByPageAction } from "../actions/get-heroes-by-page.actions";

vi.mock("../actions/get-heroes-by-page.actions", () => ({
  getHeroByPageAction: vi.fn(),
}));

const mockGetHeroByPageActions = vi.mocked(getHeroByPageAction);

describe("usePaginationHero", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test("should return the initial state (isLoading)", () => {
    const { result } = renderHook(() => usePaginatedHero(1, 6), {
      wrapper: tanStackCustomProvider(),
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.isError).toBe(false);
    expect(result.current.data).toBeUndefined();
  });

  test("should return success state with data when the API call succeeds", async () => {
    const mockHeroesData = {
      total: 20,
      pages: 4,
      heroes: [],
    };

    mockGetHeroByPageActions.mockResolvedValue(mockHeroesData);

    const { result } = renderHook(() => usePaginatedHero(1, 6), {
      wrapper: tanStackCustomProvider(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.status).toBe("success");
    expect(mockGetHeroByPageActions).toHaveBeenCalled();
    expect(mockGetHeroByPageActions).toHaveBeenCalledWith(1, 6, "all");
  });

  test("should call getHeroByPageActions with arguments", async () => {
    const mockHeroesData = {
      total: 20,
      pages: 4,
      heroes: [],
    };

    mockGetHeroByPageActions.mockResolvedValue(mockHeroesData);

    const { result } = renderHook(() => usePaginatedHero(2, 16, "heroesABC"), {
      wrapper: tanStackCustomProvider(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.status).toBe("success");
    expect(mockGetHeroByPageActions).toHaveBeenCalled();
    expect(mockGetHeroByPageActions).toHaveBeenCalledWith(2, 16, "heroesABC");
  });
});
