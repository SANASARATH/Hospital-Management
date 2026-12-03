import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the hospital appointment system", () => {
  render(<App />);
  const heading = screen.getByText(/Hospital Appointment System/i);
  expect(heading).toBeInTheDocument();
});