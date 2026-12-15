import type { JSX } from "react";
import {
  Group as ReactAriaGroup,
  GroupProps as ReactAriaGroupProps,
  Label,
} from "react-aria-components";

import "./InputGroup.css";

export interface InputGroupProps extends ReactAriaGroupProps {
  /* Label */
  label?: string;
  /* Toggles between horizontal and vertical layouts */
  orientation?: "horizontal" | "vertical";
}

export default function InputGroup({
  orientation = "vertical",
  label,
  children,
  ...props
}: InputGroupProps): JSX.Element {
  return (
    <ReactAriaGroup {...props} className={`bcds-react-aria-InputGroup`}>
      <>
        {label && (
          <Label className="bcds-react-aria-InputGroup--Label">{label}</Label>
        )}
        <div className={`bcds-react-aria-InputGroup--Fieldset ${orientation}`}>
          <>{children}</>
        </div>
      </>
    </ReactAriaGroup>
  );
}
