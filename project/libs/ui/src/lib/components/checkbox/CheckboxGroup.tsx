import { FunctionComponent } from "react";
import { Checkbox } from "./Checkbox";
import styles from "./checkbox.module.css";

export interface CheckboxGroupProps
  extends Omit<React.HTMLProps<HTMLFieldSetElement>, "onChange" | "checked"> {
  options: string[];
  values: string[];
  onChange: (value: string[]) => void;
}

export const CheckboxGroup: FunctionComponent<CheckboxGroupProps> = ({
  title,
  options,
  values,
  onChange,
  className,
  label,
  ...rest
}) => {
  return (
    <fieldset {...rest} className={`${styles.fieldset} ${className}`}>
      {label && <legend className={styles.text}>{label}</legend>}
      {options.map((o) => (
        <Checkbox
          key={o}
          value={o}
          label={o}
          checked={values.includes(o)}
          onChange={(event) => {
            const checked = event.target.checked;
            const value = event.target.value;
            const newValue = checked
              ? [...values, value]
              : values.filter((c) => c !== value);
            onChange(newValue);
          }}
        />
      ))}
    </fieldset>
  );
};
