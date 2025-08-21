import { TaskPriority, TaskRdo, TaskStatus } from "../../gateways";
import { TaskModel } from "../task";

describe("TaskModel", () => {
  const mockTask: TaskRdo = {
    id: "1",
    title: "Test Task",
    status: TaskStatus.Pending,
    description: "This is a test task",
    dueDate: "2025-08-31T00:00:00Z",
    priority: TaskPriority.Medium,
    createdAt: "2025-08-01T00:00:00Z",
    updatedAt: "2025-08-02T00:00:00Z",
  };

  const taskModel = new TaskModel(mockTask);

  it("should return the correct id", () => {
    expect(taskModel.id).toBe("1");
  });

  it("should return the correct title", () => {
    expect(taskModel.title).toBe("Test Task");
  });

  it("should return the correct description", () => {
    expect(taskModel.description).toBe("This is a test task");
  });

  it("should format the dueDate correctly", () => {
    expect(taskModel.dueDate).toBe(
      new Date("2025-08-31T00:00:00Z").toDateString()
    );
  });

  it("should format the createdAt date correctly", () => {
    expect(taskModel.createdAt).toBe(
      new Date("2025-08-01T00:00:00Z").toDateString()
    );
  });

  it("should format the updatedAt date correctly", () => {
    expect(taskModel.updatedAt).toBe(
      new Date("2025-08-02T00:00:00Z").toDateString()
    );
  });

  it("should return the correct status", () => {
    expect(taskModel.status).toBe(TaskStatus.Pending);
  });

  it("should return the correct status text", () => {
    expect(taskModel.statusText).toBe("Unassigned");
  });

  it("should return the correct priority", () => {
    expect(taskModel.priority).toBe(TaskPriority.Medium);
  });

  it("should return the correct priority text", () => {
    expect(taskModel.priorityText).toBe("Medium");
  });

  it("should return true for isUnassigned when status is pending", () => {
    expect(taskModel.isUnassigned).toBe(true);
  });

  it("should return false for isUnassigned when status is not pending", () => {
    const inProgressMock = { ...mockTask, status: TaskStatus.InProgress };
    const inProgressTask = new TaskModel(inProgressMock);
    expect(inProgressTask.isUnassigned).toBe(false);
  });
});
