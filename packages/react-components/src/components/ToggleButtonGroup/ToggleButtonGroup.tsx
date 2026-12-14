import type { JSX } from "react";
import {
  ToggleButtonGroup as ReactAriaToggleButtonGroup,
  ToggleButtonGroupProps as ReactAriaToggleButtonGroupProps,
} from "react-aria-components";

import "./ToggleButtonGroup.css";
import InputLabel from "../Subcomponents/InputLabel";

export interface ToggleButtonGroupProps extends ReactAriaToggleButtonGroupProps {
  /* Sets size of button group */
  size?: "small" | "medium";
  /* Sets text label above button group */
  label?: string;
}

export default function ToggleButtonGroup({
  label,
  size = "medium",
  children,
  ...props
}: ToggleButtonGroupProps): JSX.Element {
  return (
    <>
      {label && <InputLabel size={size}>{label}</InputLabel>}
      <ReactAriaToggleButtonGroup
        className={`bcds-react-aria-ToggleButtonGroup ${
          size === "small" ? "small" : "medium"
        }`}
        {...props}
      >
        {children}
      </ReactAriaToggleButtonGroup>
    </>
  );
}
