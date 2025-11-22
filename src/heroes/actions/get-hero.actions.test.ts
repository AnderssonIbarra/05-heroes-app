import { describe, expect, test } from "vitest";
import { getHeroAction } from "./get-hero.actions";

describe("getHeroAction", async () => {
  test("should fetch hero data and return with complete image url", async () => {
    const idSlug = "clark-kent";
    const result = await getHeroAction(idSlug);

    expect(result).toStrictEqual({
      id: "1",
      name: "Clark Kent",
      slug: "clark-kent",
      alias: "Superman",
      powers: [
        "Súper fuerza",
        "Vuelo",
        "Visión de calor",
        "Visión de rayos X",
        "Invulnerabilidad",
        "Súper velocidad",
      ],
      description:
        "El Último Hijo de Krypton, protector de la Tierra y símbolo de esperanza para toda la humanidad.",
      strength: 10,
      intelligence: 8,
      speed: 9,
      durability: 10,
      team: "Liga de la Justicia",
      image: "http://localhost:3001/images/1.jpeg",
      firstAppearance: "1938",
      status: "Active",
      category: "Hero",
      universe: "DC",
    });
    expect(result.image).toContain("http://localhost:3001/images/1.jpeg");
  });

  test("should throw an error if hero is not found", async () => {
    const idSlug = "Batman-2";

    const result = await getHeroAction(idSlug).catch((error) => {
      expect(error).toBeDefined();
      expect(error.status).toStrictEqual(404);
    });

    expect(result).toBeUndefined();
  });
});
