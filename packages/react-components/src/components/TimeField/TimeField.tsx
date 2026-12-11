import type { JSX } from "react";
import {
  TimeField as ReactAriaTimeField,
  TimeFieldProps as ReactAriaTimeFieldProps,
  TimeValue,
  ValidationResult,
  DateInput,
} from "react-aria-components";

import "./TimeField.css";
import DateSegment from "../DateSegment";
import InputLabel from "../Subcomponents/InputLabel";
import InputDescription from "../Subcomponents/InputDescription";
import ErrorMessage from "../Subcomponents/ErrorMessage";

export interface TimeFieldProps<
  T extends TimeValue,
> extends ReactAriaTimeFieldProps<T> {
  /* Sets size of text input field */
  size?: "medium" | "small";
  /* Sets text label above text input field */
  label?: string;
  /* Sets optional description text below text input field */
  description?: string;
  /* Used for data validation and error handling */
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export default function TimeField<T extends TimeValue>({
  size = "medium",
  label,
  description,
  errorMessage,
  ...props
}: TimeFieldProps<T>): JSX.Element {
  return (
    <ReactAriaTimeField
      className={`bcds-react-aria-TimeField ${size}`}
      {...props}
    >
      {({ isRequired, isInvalid }) => (
        <>
          {label && (
            <InputLabel isRequired={isRequired} size={size}>
              {label}
            </InputLabel>
          )}
          <div className="bcds-react-aria-TimeField--InputContainer">
            <DateInput className="bcds-react-aria-TimeField--Input">
              {(segment) => (
                <DateSegment
                  className="bcds-react-aria-TimeField--Segment"
                  segment={segment}
                />
              )}
            </DateInput>
          </div>
          {description && <InputDescription>{description}</InputDescription>}
          {isInvalid && <ErrorMessage>{errorMessage}</ErrorMessage>}
        </>
      )}
    </ReactAriaTimeField>
  );
}
