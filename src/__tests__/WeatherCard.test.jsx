import { render, screen } from "@testing-library/react";
import WeatherCard from "@/components/WeatherCard";

describe("WeatherCard Component", () => {
  test("renders weather info when data is available", () => {
    const dummy = {
      name: "Bandung",
      temp: 20,
      description: "hujan",
      icon: "10d",
    };

    render(
      <WeatherCard
        weather={dummy}
        searched={true}
        loading={false}
        dark={false}
      />
    );

    expect(screen.getByText("Bandung")).toBeInTheDocument();
    expect(screen.getByText("20°C")).toBeInTheDocument();
    expect(screen.getByText("hujan")).toBeInTheDocument();
  });

  test("shows loading message when loading is true", () => {
    render(<WeatherCard loading={true} searched={true} />);

    expect(
      screen.getByText(/Memuat data cuaca/i)
    ).toBeInTheDocument();
  });

  test("shows error message when city not found", () => {
    render(<WeatherCard weather={null} loading={false} searched={true} />);

    expect(
      screen.getByText("Kota tidak ditemukan 😞")
    ).toBeInTheDocument();
  });
});
