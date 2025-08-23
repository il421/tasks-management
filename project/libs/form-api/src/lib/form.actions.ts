import { Dispatch } from "react";
import {
  FormActionsTypes,
  ResetFormAction,
  SetFormValueAction,
  SubmittingFormAction,
  FailedSubmittingFormAction,
} from "./form.types";

export const setFormValue =
  <Payload, FormValues extends object>(
    dispatch: Dispatch<SetFormValueAction<FormValues>>
  ) =>
  (field: keyof FormValues, value: Payload) => {
    dispatch({
      type: FormActionsTypes.SetValue,
      payload: { field, value },
    });
  };

export const resetForm = (dispatch: Dispatch<ResetFormAction>) => () => {
  dispatch({
    type: FormActionsTypes.Reset,
    payload: null,
  });
};

export const submittingForm =
  (dispatch: Dispatch<SubmittingFormAction>) => (value: boolean) => {
    dispatch({
      type: FormActionsTypes.Submitting,
      payload: value,
    });
  };

export const submittingFailedForm =
  (dispatch: Dispatch<FailedSubmittingFormAction>) => (value: boolean) => {
    dispatch({
      type: FormActionsTypes.Failed,
      payload: value,
    });
  };
