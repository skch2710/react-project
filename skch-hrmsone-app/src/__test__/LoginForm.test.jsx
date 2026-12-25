import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, jest } from "@jest/globals";
import LoginForm from "../pages/Auth/Login/LoginForm";

describe("LoginForm", () => {
  it("toggles an empty password field without submitting the form", () => {
    const onLogin = jest.fn();
    render(<LoginForm onLogin={onLogin} />);

    const password = screen.getByPlaceholderText("Enter your password");

    expect(password).toHaveAttribute("type", "password");
    fireEvent.click(screen.getByRole("button", { name: "Show password" }));

    expect(password).toHaveAttribute("type", "text");
    expect(
      screen.getByRole("button", { name: "Hide password" }),
    ).toHaveAttribute("aria-pressed", "true");
    expect(onLogin).not.toHaveBeenCalled();
  });
});
