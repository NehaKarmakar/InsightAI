
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";

function TestComponent() {
  return <h1>InsightAI Testing Setup</h1>;
}

describe("InsightAI Testing Setup", () => {
  it("renders the test component successfully", () => {
    render(<TestComponent />);

    expect(
      screen.getByRole("heading", { name: "InsightAI Testing Setup" })
    ).toBeInTheDocument();
  });
});
