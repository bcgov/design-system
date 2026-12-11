import type { JSX } from "react";
import {
  TextField as ReactAriaTextField,
  TextFieldProps as ReactAriaTextFieldProps,
  Input,
  FieldError,
  ValidationResult,
} from "react-aria-components";

import "./TextField.css";
import InputLabel from "../Subcomponents/InputLabel";
import InputDescription from "../Subcomponents/InputDescription";
import SvgExclamationIcon from "../Icons/SvgExclamationIcon";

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
            {isInvalid && (
              <SvgExclamationIcon className="bcds-react-aria-TextField--ErrorIcon" />
            )}
            {iconRight}
          </div>
          {description && <InputDescription>{description}</InputDescription>}
          <FieldError className="bcds-react-aria-TextField--Error">
            {errorMessage}
          </FieldError>
        </>
      )}
    </ReactAriaTextField>
  );
}
