import { render, screen } from "@testing-library/react";
import HandleError from "@/components/HandleError";

test("HandleError renders error message", () => {
  render(<HandleError dark={false} />);
  expect(screen.getByText("Kota tidak ditemukan 😞")).toBeInTheDocument();
});
