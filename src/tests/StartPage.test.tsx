import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import StartPage from "../pages/StartPage";

const renderStartPage = () => {
  render(
    <MemoryRouter>
      <StartPage />
    </MemoryRouter>,
  );
};
describe("StartPage", () => {
  it("shows errors when the form is submitted empty", async () => {
    const user = userEvent.setup();
    renderStartPage();

    await user.click(screen.getByRole("button", { name: "Start quiz" }));

    expect(await screen.findByText("Choose a category")).toBeInTheDocument();
    expect(screen.getByText("Choose a difficulty")).toBeInTheDocument();
    expect(screen.getByText("Enter a number")).toBeInTheDocument();
  });

  it("shows an error when the number of questions is too high", async () => {
    const user = userEvent.setup();
    renderStartPage();

    await user.type(screen.getByLabelText("Number of questions"), "60");
    await user.click(screen.getByRole("button", { name: "Start quiz" }));

    expect(await screen.findByText("At most 50 questions")).toBeInTheDocument();
  });
});
