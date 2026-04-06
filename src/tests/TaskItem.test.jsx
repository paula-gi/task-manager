import { test, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import TaskItem from "../components/TaskItem";
import { TaskProvider } from "../context/TaskContext";

const task = {
  id: 1,
  text: "Learn React",
  status: "pending"
};

test("renders task text and allows interaction", () => {
  render(
    <TaskProvider>
      <TaskItem task={task} />
    </TaskProvider>
  );

  const text = screen.getByText("Learn React");

  fireEvent.click(text);

  expect(text).toBeInTheDocument();

  
});