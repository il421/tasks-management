import { renderHook } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import {
  TaskPriority,
  TaskRdo,
  TaskStatus,
} from "../../../../../services/gateways";
import { TaskModel } from "../../../../../services/models";
import { useGroupTasksList } from "../use-group-tasks-list";

const makeTaskRdo = (overrides: Partial<TaskRdo>): TaskRdo => ({
  id: overrides.id ?? Math.random().toString(),
  title: overrides.title ?? "Test Task",
  description: overrides.description ?? "Description",
  dueDate: overrides.dueDate ?? new Date().toISOString(),
  createdAt: overrides.createdAt ?? new Date().toISOString(),
  updatedAt: overrides.updatedAt ?? new Date().toISOString(),
  status: overrides.status ?? TaskStatus.Pending,
  priority: overrides.priority ?? TaskPriority.Medium,
});

const makeTask = (overrides: Partial<TaskRdo>) =>
  new TaskModel(makeTaskRdo(overrides));

describe("useGroupTasksList", () => {
  it("returns empty groups when no tasks provided", () => {
    const { result } = renderHook(() => useGroupTasksList([]));

    expect(result.current).toEqual({
      unassigned: [],
      assigned: [],
      completed: [],
    });
  });

  it("groups unassigned (Pending) tasks", () => {
    const tasks = [
      makeTask({ id: "1", status: TaskStatus.Pending }),
      makeTask({ id: "2", status: TaskStatus.Pending }),
    ];

    const { result } = renderHook(() => useGroupTasksList(tasks));

    expect(result.current.unassigned).toHaveLength(2);
    expect(result.current.assigned).toHaveLength(0);
    expect(result.current.completed).toHaveLength(0);
  });

  it("groups assigned (InProgress) tasks", () => {
    const tasks = [
      makeTask({ id: "1", status: TaskStatus.InProgress }),
      makeTask({ id: "2", status: TaskStatus.InProgress }),
    ];

    const { result } = renderHook(() => useGroupTasksList(tasks));

    expect(result.current.assigned).toHaveLength(2);
    expect(result.current.unassigned).toHaveLength(0);
    expect(result.current.completed).toHaveLength(0);
  });

  it("groups completed tasks", () => {
    const tasks = [
      makeTask({ id: "1", status: TaskStatus.Completed }),
      makeTask({ id: "2", status: TaskStatus.Completed }),
    ];

    const { result } = renderHook(() => useGroupTasksList(tasks));

    expect(result.current.completed).toHaveLength(2);
    expect(result.current.unassigned).toHaveLength(0);
    expect(result.current.assigned).toHaveLength(0);
  });

  it("distributes mixed statuses correctly", () => {
    const tasks = [
      makeTask({ id: "1", status: TaskStatus.Pending }),
      makeTask({ id: "2", status: TaskStatus.InProgress }),
      makeTask({ id: "3", status: TaskStatus.Completed }),
    ];

    const { result } = renderHook(() => useGroupTasksList(tasks));

    expect(result.current.unassigned).toHaveLength(1);
    expect(result.current.assigned).toHaveLength(1);
    expect(result.current.completed).toHaveLength(1);
  });

  it("memoizes result when tasks array reference is unchanged", () => {
    const tasks = [makeTask({ id: "1", status: TaskStatus.Pending })];

    const { result, rerender } = renderHook(
      ({ tasks }) => useGroupTasksList(tasks),
      { initialProps: { tasks } }
    );

    const firstResult = result.current;

    // re-render with the same tasks reference
    rerender({ tasks });

    expect(result.current).toBe(firstResult);
  });
});
