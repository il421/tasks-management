import { describe, it, expect } from "vitest";
import { formReducer } from "../form.reducer.js";
import {
  FormActions,
  FormActionsTypes,
  FormContextState,
} from "../form.types.js"; // adjust path

type TestFormValues = {
  name: string;
  age: number;
};

const initialValues: TestFormValues = {
  name: "John",
  age: 30,
};

const initialState: FormContextState<TestFormValues> = {
  values: initialValues,
  initialValues,
  fields: {
    name: { dirty: false, error: undefined },
    age: { dirty: false, error: undefined },
  },
  isSubmitting: false,
  isFailedSubmit: false,
  dirty: false,
};

describe("formReducer", () => {
  it("should handle SUBMITTING action", () => {
    const action: FormActions<TestFormValues> = {
      type: FormActionsTypes.Submitting,
      payload: true,
    };
    const state = formReducer(initialState, action);
    expect(state.isSubmitting).toBe(true);
    expect(state.isFailedSubmit).toBe(false);
  });

  it("should handle FAILED action", () => {
    const action: FormActions<TestFormValues> = {
      type: FormActionsTypes.Failed,
      payload: true,
    };
    const state = formReducer(initialState, action);
    expect(state.isFailedSubmit).toBe(true);
    expect(state.isSubmitting).toBe(false);
  });

  it("should handle RESET action", () => {
    const modifiedState = {
      ...initialState,
      values: { name: "Jane", age: 25 },
      dirty: true,
    };

    const action: FormActions<TestFormValues> = {
      type: FormActionsTypes.Reset,
      payload: null,
    };

    const state = formReducer(modifiedState, action);

    // Reset should return to initial values
    expect(state.values).toEqual(initialValues);
    expect(state.isSubmitting).toBe(false);
    expect(state.isFailedSubmit).toBe(false);
    expect(state.dirty).toBe(false);
  });

  it("should handle SET_VALUE and mark field dirty when value changes", () => {
    const action: FormActions<TestFormValues> = {
      type: FormActionsTypes.SetValue,
      payload: { field: "name", value: "Jane" },
    };

    const state = formReducer(initialState, action);

    expect(state.values.name).toBe("Jane");
    expect(state.fields.name.dirty).toBe(true);
    expect(state.dirty).toBe(true);
  });

  it("should handle SET_VALUE and keep field not dirty when value is the same", () => {
    const action: FormActions<TestFormValues> = {
      type: FormActionsTypes.SetValue,
      payload: { field: "name", value: "John" }, // same as initial
    };

    const state = formReducer(initialState, action);

    expect(state.values.name).toBe("John");
    expect(state.fields.name.dirty).toBe(false);
    expect(state.dirty).toBe(false);
  });

  it("should clear field error when SET_VALUE is called", () => {
    const erroredState: FormContextState<TestFormValues> = {
      ...initialState,
      fields: {
        ...initialState.fields,
        name: { dirty: false, error: "Required" },
      },
    };

    const action: FormActions<TestFormValues> = {
      type: FormActionsTypes.SetValue,
      payload: { field: "name", value: "Jane" },
    };

    const state = formReducer(erroredState, action);

    expect(state.fields.name.error).toBeUndefined();
  });

  it("should return same state for unknown action", () => {
    const action = { type: "UNKNOWN" };
    // @ts-expect-error – testing unhandled action
    const state = formReducer(initialState, action);
    expect(state).toBe(initialState);
  });

  it("should set errors on specified fields", () => {
    const state = formReducer(initialState, {
      type: FormActionsTypes.SetErrors,
      payload: { name: "Name is required", age: "Age must be > 18" },
    });

    expect(state.fields.name.error).toBe("Name is required");
    expect(state.fields.age.error).toBe("Age must be > 18");
  });

  it("should clear error if payload value is undefined", () => {
    const withError = {
      ...initialState,
      fields: {
        ...initialState.fields,
        name: { dirty: false, error: "Some error" },
      },
    };

    const state = formReducer(withError, {
      type: FormActionsTypes.SetErrors,
      payload: { name: undefined },
    });

    expect(state.fields.name.error).toBeUndefined();
  });
});
