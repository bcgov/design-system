import type { JSX } from "react";
import {
  RadioGroup as ReactAriaRadioGroup,
  RadioGroupProps as ReactAriaRadioGroupProps,
  RadioGroupRenderProps,
  ValidationResult,
} from "react-aria-components";

import "./RadioGroup.css";
import InputLabel from "../Subcomponents/InputLabel/InputLabel";
import InputDescription from "../Subcomponents/InputDescription/InputDescription";
import ErrorMessage from "../Subcomponents/ErrorMessage";

export interface RadioGroupProps extends ReactAriaRadioGroupProps {
  children?: React.ReactNode;
  /* Group label */
  label?: string;
  /* Group description */
  description?: string;
  /* Error message */
  errorMessage?: string | ((validation: ValidationResult) => string);
  /** `flex-wrap` style property, defaults to `nowrap` */
  flexWrap?: "nowrap" | "wrap" | "wrap-reverse";
}

export default function RadioGroup({
  orientation = "vertical",
  label,
  description,
  children,
  errorMessage,
  flexWrap = "nowrap",
  ...props
}: RadioGroupProps): JSX.Element {
  return (
    <ReactAriaRadioGroup
      className="bcds-react-aria-RadioGroup"
      orientation={orientation}
      {...props}
    >
      {({ isRequired, isInvalid }: RadioGroupRenderProps) => (
        <>
          {label && (
            <InputLabel isRequired={isRequired} size="small">
              {label}
            </InputLabel>
          )}
          <div
            className={`bcds-react-aria-RadioGroup--options ${orientation} flex-wrap-${flexWrap}`}
          >
            {children}
          </div>
          {description && <InputDescription>{description}</InputDescription>}
          {isInvalid && <ErrorMessage>{errorMessage}</ErrorMessage>}
        </>
      )}
    </ReactAriaRadioGroup>
  );
}
