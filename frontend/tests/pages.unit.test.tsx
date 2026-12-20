
import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";

import Dashboard from "../components/dashboard";
import LoginPage from "../app/login/page";
import SignupPage from "../app/signup/page";
import UsersPage from "../app/users/page";
import ReportsPage from "../app/reports/page";
import AIAssistantPage from "../app/ai-assistant/page";

describe("InsightAI Page Unit Tests", () => {
  it("renders Dashboard", () => {
    render(<Dashboard />);
    expect(document.body).toBeTruthy();
  });

  it("renders Login page", () => {
    render(<LoginPage />);
    expect(document.body).toBeTruthy();
  });

  it("renders Registration page", () => {
    render(<SignupPage />);
    expect(document.body).toBeTruthy();
  });

  it("renders Users page", () => {
    render(<UsersPage />);
    expect(document.body).toBeTruthy();
  });

  it("renders Reports page", () => {
    render(<ReportsPage />);
    expect(document.body).toBeTruthy();
  });

  it("renders AI Assistant page", () => {
    render(<AIAssistantPage />);
    expect(document.body).toBeTruthy();
  });
});
