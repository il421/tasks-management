import * as Joi from "joi";
import { TaskDto, TaskPriority } from "../../../services/gateways";

const schema = Joi.object({
  title: Joi.string().required(),
  dueDate: Joi.string().required(),
  priority: Joi.string().allow(Object.values(TaskPriority).join(",")),
}).messages({ "any.required": "Required." });

export const getValidationErrors = (values: Partial<TaskDto>) => {
  const res = schema.validate(values, {
    abortEarly: false,
    allowUnknown: true,
  });

  if (res.error?.details) {
    return res.error?.details.reduce((acc, error) => {
      return { ...acc, [error.path[0]]: error.message };
    }, {});
  }

  return undefined;
};
