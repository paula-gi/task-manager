import { test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import TaskForm from "../components/TaskForm";
import { TaskProvider } from "../context/TaskContext";

test("allows user to type a task", () => {
  render(
    <TaskProvider>
      <TaskForm />
    </TaskProvider>
  );

  const input = screen.getByPlaceholderText(/add/i);

  fireEvent.change(input, {
    target: { value: "Learn testing" }
  });

  expect(input.value).toBe("Learn testing");
});