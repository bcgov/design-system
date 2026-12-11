import type { JSX } from "react";
import {
  TextField as ReactAriaTextField,
  TextFieldProps as ReactAriaTextFieldProps,
  Input,
  ValidationResult,
} from "react-aria-components";

import "./TextField.css";
import InputLabel from "../Subcomponents/InputLabel";
import InputDescription from "../Subcomponents/InputDescription";
import ErrorMessage from "../Subcomponents/ErrorMessage";

export interface TextFieldProps extends ReactAriaTextFieldProps {
  /* Sets size of text input field */
  size?: "medium" | "small";
  /* Sets text label above text input field */
  label?: string;
  /* Sets optional description text below text input field */
  description?: string;
  /* Used for data validation and error handling */
  errorMessage?: string | ((validation: ValidationResult) => string);
  /* Icon slot to left of text input field */
  iconLeft?: React.ReactElement;
  /* Icon slot to right of text input field */
  iconRight?: React.ReactElement;
}

export default function TextField({
  size,
  label,
  description,
  errorMessage,
  iconLeft,
  iconRight,
  ...props
}: TextFieldProps): JSX.Element {
  return (
    <ReactAriaTextField className="bcds-react-aria-TextField" {...props}>
      {({ isRequired, isInvalid }) => (
        <>
          {label && (
            <InputLabel size={size} isRequired={isRequired}>
              {label}
            </InputLabel>
          )}
          <div
            className={`bcds-react-aria-TextField--container ${size === "small" ? "small" : "medium"}`}
          >
            {iconLeft}
            <Input className="bcds-react-aria-TextField--Input" />
            {iconRight}
          </div>
          {description && <InputDescription>{description}</InputDescription>}
          {isInvalid && <ErrorMessage>{errorMessage}</ErrorMessage>}
        </>
      )}
    </ReactAriaTextField>
  );
}
