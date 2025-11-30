import { render, screen, fireEvent } from "@testing-library/react";
import DarkModeToggle from "@/components/DarkModeToggle";

test("Dark mode toggle works", () => {
  let dark = false;
  const setDark = jest.fn((value) => {
    dark = value; // simulasi state berubah
  });

  render(<DarkModeToggle dark={dark} setDark={setDark} />);

  const toggleButton = screen.getByRole("button", { name: /Dark Mode/i });
  expect(toggleButton).toBeInTheDocument();

  // Klik toggle untuk aktifkan dark mode
  fireEvent.click(toggleButton);
  expect(setDark).toHaveBeenCalledWith(true);

  // Simulasi state berubah
  render(<DarkModeToggle dark={true} setDark={setDark} />);
  fireEvent.click(screen.getByRole("button", { name: /Light Mode/i }));
  expect(setDark).toHaveBeenCalledWith(false);
});
