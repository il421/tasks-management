import { Textarea, TextareaProps } from "@project/ui";
import { FunctionComponent } from "react";
import { useFormContext } from "@project/form-api";

interface TextareaFieldProps
  extends Omit<
    TextareaProps,
    "onChange" | "onInput" | "value" | "defaultValue" | "name"
  > {
  name: string;
}

export const TextareaField: FunctionComponent<TextareaFieldProps> = ({
  name,
  ...rest
}) => {
  const { state, actions } = useFormContext();
  const value = state.values[name];

  return (
    <Textarea
      {...rest}
      value={value}
      name={name}
      onChange={(event) => {
        const newValue = event.target.value;
        actions.setValue(name, newValue);
      }}
    />
  );
};
