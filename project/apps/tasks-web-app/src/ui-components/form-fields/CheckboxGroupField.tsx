import { FunctionComponent, useMemo } from "react";
import { CheckboxGroup, CheckboxGroupProps } from "@project/ui";
import { useFormContext } from "@project/form-api";

interface CheckboxFieldProps
  extends Omit<CheckboxGroupProps, "onChange" | "values"> {
  name: string;
}

export const CheckboxGroupField: FunctionComponent<CheckboxFieldProps> = ({
  name,
  ...props
}) => {
  const { state, actions } = useFormContext();
  const currentValues: string[] = useMemo(() => {
    return state.values[name] ?? [];
  }, [state, name]);

  return (
    <CheckboxGroup
      {...props}
      name={name}
      values={currentValues}
      onChange={(newValues) => {
        const value = props.asRadio ? newValues[0] : newValues;
        actions.setValue(name, value);
      }}
    />
  );
};
