import { test, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import TaskItem from "../components/TaskItem";
import * as context from "../context/TaskContext";

test("calls moveTask when arrow button is clicked", () => {
  const moveTaskMock = vi.fn();

  vi.spyOn(context, "useTasks").mockReturnValue({
    moveTask: moveTaskMock,
    deleteTask: vi.fn()
  });

  render(
    <TaskItem
      task={{ id: 1, text: "Learn React", status: "pending" }}
      next="inprogress"
    />
  );

  fireEvent.click(screen.getByText("→"));

  expect(moveTaskMock).toHaveBeenCalledTimes(1);
  expect(moveTaskMock).toHaveBeenCalledWith(1, "inprogress");
});