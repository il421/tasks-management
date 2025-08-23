import {
  TextField as UiTextField,
  TextFieldProps as UiTextFieldProps,
} from "@project/ui";
import { FunctionComponent } from "react";
import { useFormContext } from "@project/form-api";

interface TextFieldProps
  extends Omit<
    UiTextFieldProps,
    "value" | "defaultValue" | "onChange" | "onInput"
  > {
  name: string;
}

export const TextField: FunctionComponent<TextFieldProps> = ({
  name,
  ...rest
}) => {
  const { state, actions } = useFormContext();
  const value = state.values[name];
  const error = state.fields[name]?.error;

  return (
    <UiTextField
      {...rest}
      value={value ?? ""}
      name={name}
      error={error}
      onChange={(event) => {
        const newValue = event.target.value;
        actions.setValue(name, newValue);
      }}
    />
  );
};
