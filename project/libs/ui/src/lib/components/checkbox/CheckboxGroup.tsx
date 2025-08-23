import { FunctionComponent } from "react";
import { Checkbox } from "./Checkbox";
import styles from "./checkbox.module.css";
import commonStyles from "../../common-styles/require-label.module.css";

export interface CheckboxGroupProps
  extends Omit<React.HTMLProps<HTMLFieldSetElement>, "onChange" | "checked"> {
  options: string[];
  values: string[];
  onChange: (value: string[]) => void;
  asRadio?: boolean;
}

export const CheckboxGroup: FunctionComponent<CheckboxGroupProps> = ({
  title,
  options,
  values,
  onChange,
  className,
  label,
  asRadio,
  name,
  required,
  ...rest
}) => {
  const labelStyles = required
    ? `${styles.text} ${commonStyles.required}`
    : styles.text;

  return (
    <fieldset {...rest} className={`${styles.fieldset} ${className}`}>
      {label && <legend className={labelStyles}>{label}</legend>}
      {options.map((o) => (
        <Checkbox
          key={o}
          value={o}
          label={o}
          asRadio={asRadio}
          name={asRadio ? name : undefined}
          checked={values.includes(o)}
          onChange={(event) => {
            const checked = event.target.checked;
            const value = event.target.value;

            if (asRadio) {
              return onChange([value]);
            }

            const newValue = checked
              ? [...values, value]
              : values.filter((c) => c !== value);
            return onChange(newValue);
          }}
        />
      ))}
    </fieldset>
  );
};
