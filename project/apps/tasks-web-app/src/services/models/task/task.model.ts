import { TaskDto, TaskPriority, TaskRdo, TaskStatus } from "../../gateways";
import { DateTime } from "luxon";
import { DATE_TIME_FORMATS } from "../../date-time/date-time.constants";

export class TaskModel {
  constructor(public dto: TaskRdo) {}
  readonly COMPLETED_TEXT = "Completed";
  readonly ASSIGNED_TEXT = "Assigned";
  readonly UNASSIGNED_TEXT = "Unassigned";

  readonly LOW_PRIORITY_TEXT = "Low";
  readonly MEDIUM_PRIORITY_TEXT = "Medium";
  readonly HIGH_PRIORITY_TEXT = "High";

  get id() {
    return this.dto.id;
  }

  get title() {
    return this.dto.title;
  }

  get description() {
    return this.dto.description;
  }

  get dueDate() {
    return DateTime.fromISO(this.dto.dueDate).toFormat(
      DATE_TIME_FORMATS.DEFAULT
    );
  }

  get createdAt() {
    return DateTime.fromISO(this.dto.createdAt).toFormat(
      DATE_TIME_FORMATS.DEFAULT
    );
  }

  get updatedAt() {
    return DateTime.fromISO(this.dto.updatedAt).toFormat(
      DATE_TIME_FORMATS.DEFAULT
    );
  }

  get status() {
    return this.dto.status;
  }

  get isUnassigned() {
    return this.status === TaskStatus.Pending;
  }

  get isInProgress() {
    return this.status === TaskStatus.InProgress;
  }

  get isCompleted() {
    return this.status === TaskStatus.Completed;
  }

  get statusText() {
    if (this.isCompleted) return this.COMPLETED_TEXT;
    if (this.isUnassigned) return this.UNASSIGNED_TEXT;
    if (this.isInProgress) return this.ASSIGNED_TEXT;
    return undefined;
  }

  get priority() {
    return this.dto.priority;
  }

  get isLowPriority() {
    return this.priority === TaskPriority.Low;
  }

  get isMediumPriority() {
    return this.priority === TaskPriority.Medium;
  }

  get isHighPriority() {
    return this.priority === TaskPriority.High;
  }

  get priorityText() {
    if (this.isHighPriority) return this.HIGH_PRIORITY_TEXT;
    if (this.isMediumPriority) return this.MEDIUM_PRIORITY_TEXT;
    if (this.isLowPriority) return this.LOW_PRIORITY_TEXT;
    return undefined;
  }

  get priorityCardVariant() {
    if (this.isHighPriority) return "danger";
    if (this.isMediumPriority) return "warning";
    if (this.isLowPriority) return "success";
    return undefined;
  }

  public mapUpdateDto = (update: Partial<TaskDto>) => {
    return { ...this.dto, ...update, updatedAt: DateTime.now().toISODate() };
  };

  public mapUpdateStatusDto = (status: TaskStatus): TaskDto => {
    return this.mapUpdateDto({ status });
  };
}
