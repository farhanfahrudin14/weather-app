import { render, screen, fireEvent } from "@testing-library/react";
import SearchBar from "@/components/SearchBar";

test("SearchBar renders input and button and calls onSearch", () => {
  const mockSearch = jest.fn();
  render(<SearchBar onSearch={mockSearch} dark={false} />);

  const input = screen.getByPlaceholderText("Cari kota...");
  const button = screen.getByText("Go");

  expect(input).toBeInTheDocument();
  expect(button).toBeInTheDocument();

  // Simulasi ketik kota
  fireEvent.change(input, { target: { value: "Jakarta" } });
  expect(input.value).toBe("Jakarta");

  // Simulasi klik tombol
  fireEvent.click(button);
  expect(mockSearch).toHaveBeenCalledWith("Jakarta");

  // Simulasi tekan Enter
  fireEvent.keyDown(input, { key: "Enter", code: "Enter" });
  expect(mockSearch).toHaveBeenCalledTimes(2);
});
