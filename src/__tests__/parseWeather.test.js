import { parseWeather } from "@/utils/parseWeather";

describe("parseWeather()", () => {
  test("should parse weather data correctly", () => {
    const raw = {
      cod: 200,
      name: "Jakarta",
      main: { temp: 30 },
      weather: [{ description: "clear sky", icon: "01d" }]
    };

    const result = parseWeather(raw);

    expect(result).toEqual({
      name: "Jakarta",
      temp: 30,
      description: "clear sky",
      icon: "01d"
    });
  });

  test("should return null if data is invalid", () => {
    const raw = { cod: 404 };

    const result = parseWeather(raw);

    expect(result).toBeNull();
  });
});
