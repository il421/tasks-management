import { describe, it, expect, vi } from "vitest";
import {
  setFormValue,
  resetForm,
  submittingForm,
  submittingFailedForm,
} from "../form.actions.js";
import { FormActionsTypes } from "../form.types.js";

type TestFormValues = {
  name: string;
  age: number;
};

describe("form actions", () => {
  it("setFormValue should dispatch SET_VALUE", () => {
    const dispatch = vi.fn();
    const setValue = setFormValue<string, TestFormValues>(dispatch);

    setValue("name", "Jane");

    expect(dispatch).toHaveBeenCalledWith({
      type: FormActionsTypes.SetValue,
      payload: { field: "name", value: "Jane" },
    });
  });

  it("resetForm should dispatch RESET", () => {
    const dispatch = vi.fn();
    const reset = resetForm(dispatch);

    reset();

    expect(dispatch).toHaveBeenCalledWith({
      type: FormActionsTypes.Reset,
      payload: null,
    });
  });

  it("submittingForm should dispatch SUBMITTING", () => {
    const dispatch = vi.fn();
    const submitting = submittingForm(dispatch);

    submitting(true);

    expect(dispatch).toHaveBeenCalledWith({
      type: FormActionsTypes.Submitting,
      payload: true,
    });
  });

  it("submittingFailedForm should dispatch FAILED", () => {
    const dispatch = vi.fn();
    const failed = submittingFailedForm(dispatch);

    failed(true);

    expect(dispatch).toHaveBeenCalledWith({
      type: FormActionsTypes.Failed,
      payload: true,
    });
  });
});
