import type { JSX } from "react";

import {
  Label as ReactAriaLabel,
  LabelProps as ReactAriaLabelProps,
} from "react-aria-components";

import "./InputLabel.css";

export interface InputLabelProps extends ReactAriaLabelProps {
  /* Sets text size, defaults to medium */
  size?: "small" | "medium";
  /* Toggles display of "required" indicator */
  isRequired?: boolean;
}

export default function InputLabel({
  size = "medium",
  isRequired = false,
  children,
  ...props
}: InputLabelProps): JSX.Element {
  return (
    <ReactAriaLabel {...props} className={`bcds-react-aria-InputLabel ${size}`}>
      {children}
      {isRequired && (
        <span className="required" aria-hidden="true">
          (required)
        </span>
      )}
    </ReactAriaLabel>
  );
}
