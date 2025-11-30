import { render, screen } from "@testing-library/react";
import HandleLoading from "@/components/HandleLoading";

test("HandleLoading renders loading text", () => {
  render(<HandleLoading />);
  expect(screen.getByText("Memuat data cuaca...")).toBeInTheDocument();
});
