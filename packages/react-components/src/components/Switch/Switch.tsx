import type { JSX } from "react";
import {
  SwitchButton as ReactAriaSwitchButton,
  SwitchField as ReactAriaSwitchField,
  SwitchFieldProps as ReactAriaSwitchFieldProps,
  ValidationResult,
} from "react-aria-components";

import { composeRenderProps } from "react-aria-components/composeRenderProps";

import "./Switch.css";
import InputDescription from "../Subcomponents/InputDescription/InputDescription";
import ErrorMessage from "../Subcomponents/ErrorMessage";

export interface SwitchProps extends ReactAriaSwitchFieldProps {
  /* Label positioning relative to switch */
  labelPosition?: "left" | "right";
  /* Sets optional description text below switch label */
  description?: string;
  /* Used for data validation and error handling */
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export default function Switch({
  labelPosition = "right",
  description,
  errorMessage,
  children,
  ...props
}: SwitchProps): JSX.Element {
  return (
    <ReactAriaSwitchField className="bcds-react-aria-Switch" {...props}>
      {({ isInvalid }) => (
        <>
          <ReactAriaSwitchButton className="bcds-react-aria-Switch--Button">
            {composeRenderProps(children, (children) => (
              <>
                {labelPosition === "left" && children}
                <div className="bcds-react-aria-Switch--Track">
                  <div className="bcds-react-aria-Switch--Handle" />
                </div>
                {labelPosition === "right" && children}
              </>
            ))}
          </ReactAriaSwitchButton>
          {description && <InputDescription>{description}</InputDescription>}
          {isInvalid && <ErrorMessage>{errorMessage}</ErrorMessage>}
        </>
      )}
    </ReactAriaSwitchField>
  );
}
