import { test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import TaskItem from "../components/TaskItem";
import { TaskProvider } from "../context/TaskContext";

const task = {
  id: 1,
  text: "Learn React",
  status: "pending"
};

test("renders task text", () => {
  render(
    <TaskProvider>
      <TaskItem task={task} />
    </TaskProvider>
  );

  const text = screen.getByText("Learn React");

  expect(text).toBeInTheDocument();
});