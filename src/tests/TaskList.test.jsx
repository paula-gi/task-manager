import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import TaskList from "../components/TaskList";

test("shows message when there are no tasks", () => {
  render(<TaskList title="Pending" tasks={[]} />);

  const message = screen.getByText(/no tasks/i);

  expect(message).toBeTruthy();
});