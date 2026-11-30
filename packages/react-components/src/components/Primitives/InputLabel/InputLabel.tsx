import type { JSX } from "react";

import {
  Label as ReactAriaLabel,
  LabelProps as ReactAriaLabelProps,
} from "react-aria-components";

import "./InputLabel.css";

export interface InputLabelProps extends ReactAriaLabelProps {
  /* Sets text size, defaults to medium */
  size?: "small" | "medium";
}

export default function InputLabel({
  size = "medium",
  children,
  ...props
}: InputLabelProps): JSX.Element {
  return (
    <ReactAriaLabel {...props} className={`bcds-react-aria-Label ${size}`}>
      {children}
    </ReactAriaLabel>
  );
}
