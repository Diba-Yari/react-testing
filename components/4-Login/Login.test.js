import { render, screen, fireEvent } from "@testing-library/react";
import Login from "./Login";

describe("Login component", () => {
  test("renders a button", () => {
    render(<Login />);
    const buttonElement = screen.getByRole("button");
    expect(buttonElement).toBeInTheDocument();
  });

  test('button displays "login" as initial text', () => {
    render(<Login />);
    const buttonElement = screen.getByRole("button", { name: /login/i });
    expect(buttonElement).toBeInTheDocument();
    expect(buttonElement).toHaveTextContent("login");
  });

  test('button text changes to "logout" when clicked', () => {
    render(<Login />);
    const buttonElement = screen.getByRole("button", { name: /login/i });

    fireEvent.click(buttonElement);

    expect(buttonElement).toHaveTextContent("logout");
  });
});
