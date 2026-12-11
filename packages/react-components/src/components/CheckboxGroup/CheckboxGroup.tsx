import type { JSX } from "react";
import {
  CheckboxGroup as ReactAriaCheckboxGroup,
  CheckboxGroupRenderProps,
} from "react-aria-components";

import type {
  CheckboxGroupProps as ReactAriaCheckboxGroupProps,
  ValidationResult,
} from "react-aria-components";

import "./CheckboxGroup.css";
import InputLabel from "../Subcomponents/InputLabel/InputLabel";
import InputDescription from "../Subcomponents/InputDescription/InputDescription";
import ErrorMessage from "../Subcomponents/ErrorMessage";

export interface CheckboxGroupProps extends ReactAriaCheckboxGroupProps {
  /* Group orientation, defaults to `vertical` */
  orientation?: "horizontal" | "vertical";
  /* Group label */
  label?: string;
  /* Group description */
  description?: string;
  /* Error message */
  errorMessage?: string | ((validation: ValidationResult) => string);
  /** `flex-wrap` style property, defaults to `nowrap` */
  flexWrap?: "nowrap" | "wrap" | "wrap-reverse";
}

export default function CheckboxGroup({
  orientation = "vertical",
  label,
  description,
  errorMessage,
  flexWrap = "nowrap",
  children,
  ...props
}: CheckboxGroupProps): JSX.Element {
  return (
    <ReactAriaCheckboxGroup
      className={`bcds-react-aria-CheckboxGroup`}
      {...props}
    >
      {({ isRequired, isInvalid }: CheckboxGroupRenderProps) => (
        <>
          {label && (
            <InputLabel isRequired={isRequired} size="small">
              {label}
            </InputLabel>
          )}
          <div
            className={`bcds-react-aria-CheckboxGroup--options ${orientation} flex-wrap-${flexWrap}`}
          >
            <>{children}</>
          </div>
          {description && <InputDescription>{description}</InputDescription>}
          {isInvalid && <ErrorMessage>{errorMessage}</ErrorMessage>}
        </>
      )}
    </ReactAriaCheckboxGroup>
  );
}
