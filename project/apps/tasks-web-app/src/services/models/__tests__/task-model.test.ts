import { TaskDto, TaskPriority, TaskRdo, TaskStatus } from "../../gateways";
import { TaskModel } from "../task";

const makeRdo = (overrides: Partial<TaskRdo>): TaskRdo => ({
  id: overrides.id ?? "1",
  title: overrides.title ?? "Test Task",
  description: overrides.description ?? "Description",
  dueDate: overrides.dueDate ?? new Date("2025-01-01").toISOString(),
  createdAt: overrides.createdAt ?? new Date("2025-01-02").toISOString(),
  updatedAt: overrides.updatedAt ?? new Date("2025-01-03").toISOString(),
  status: overrides.status ?? TaskStatus.Pending,
  priority: overrides.priority ?? TaskPriority.Medium,
});

describe("TaskModel", () => {
  it("exposes basic fields", () => {
    const task = new TaskModel(
      makeRdo({
        id: "123",
        title: "My Task",
        description: "Some desc",
      })
    );

    expect(task.id).toBe("123");
    expect(task.title).toBe("My Task");
    expect(task.description).toBe("Some desc");
    expect(typeof task.dueDate).toBe("string"); // formatted date
    expect(typeof task.createdAt).toBe("string");
    expect(typeof task.updatedAt).toBe("string");
  });

  describe("status checks", () => {
    it("detects unassigned (Pending)", () => {
      const task = new TaskModel(makeRdo({ status: TaskStatus.Pending }));
      expect(task.isUnassigned).toBe(true);
      expect(task.statusText).toBe("Unassigned");
    });

    it("detects assigned (InProgress)", () => {
      const task = new TaskModel(makeRdo({ status: TaskStatus.InProgress }));
      expect(task.isInProgress).toBe(true);
      expect(task.statusText).toBe("Assigned");
    });

    it("detects completed", () => {
      const task = new TaskModel(makeRdo({ status: TaskStatus.Completed }));
      expect(task.isCompleted).toBe(true);
      expect(task.statusText).toBe("Completed");
    });
  });

  describe("priority checks", () => {
    it("detects low priority", () => {
      const task = new TaskModel(makeRdo({ priority: TaskPriority.Low }));
      expect(task.isLowPriority).toBe(true);
      expect(task.priorityText).toBe("Low");
      expect(task.priorityCardVariant).toBe("success");
    });

    it("detects medium priority", () => {
      const task = new TaskModel(makeRdo({ priority: TaskPriority.Medium }));
      expect(task.isMediumPriority).toBe(true);
      expect(task.priorityText).toBe("Medium");
      expect(task.priorityCardVariant).toBe("warning");
    });

    it("detects high priority", () => {
      const task = new TaskModel(makeRdo({ priority: TaskPriority.High }));
      expect(task.isHighPriority).toBe(true);
      expect(task.priorityText).toBe("High");
      expect(task.priorityCardVariant).toBe("danger");
    });
  });

  describe("mapping methods", () => {
    it("mapUpdateDto merges updates into dto", () => {
      const task = new TaskModel(makeRdo({ id: "123", title: "Original" }));
      const dto = task.mapUpdateDto({ title: "Updated" });

      expect(dto.id).toBe("123");
      expect(dto.title).toBe("Updated");
    });

    it("mapUpdateStatusDto updates status", () => {
      const task = new TaskModel(makeRdo({ status: TaskStatus.Pending }));
      const dto: TaskDto = task.mapUpdateStatusDto(TaskStatus.Completed);

      expect(dto.status).toBe(TaskStatus.Completed);
    });
  });
});
