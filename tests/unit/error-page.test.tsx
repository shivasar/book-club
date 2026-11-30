import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ErrorPage from "../../src/app/error";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it("logs the error, hides its details, and allows a retry", () => {
  const error = new Error("private diagnostic detail");
  const reset = vi.fn();
  const log = vi.spyOn(console, "error").mockImplementation(() => {});

  render(<ErrorPage error={error} reset={reset} />);

  expect(screen.getByRole("heading", { name: "Something went wrong" })).toBeTruthy();
  expect(document.body.textContent).not.toContain(error.message);
  expect(log).toHaveBeenCalledWith("Book Club page failed to load:", error);

  fireEvent.click(screen.getByRole("button", { name: "Try again" }));
  expect(reset).toHaveBeenCalledOnce();
});
