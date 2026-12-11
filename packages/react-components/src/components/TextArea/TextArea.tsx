import type { JSX } from "react";
import { useState } from "react";
import {
  TextField as ReactAriaTextField,
  TextFieldProps as ReactAriaTextFieldProps,
  TextArea as ReactAriaTextArea,
  ValidationResult,
} from "react-aria-components";

import "./TextArea.css";
import InputLabel from "../Subcomponents/InputLabel";
import InputDescription from "../Subcomponents/InputDescription";
import ErrorMessage from "../Subcomponents/ErrorMessage";

export interface TextAreaProps extends ReactAriaTextFieldProps {
  /* Sets text label above text input field */
  label?: string;
  /* Sets optional description text below text input field */
  description?: string;
  /* Used for data validation and error handling */
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export default function TextArea({
  label,
  description,
  errorMessage,
  maxLength,
  onChange,
  value,
  ...props
}: TextAreaProps): JSX.Element {
  // handler for character counter, displayed when a maxLength is set
  const [charCount, setCharCount] = useState(value ? value.length : 0);

  function handleChange(text: string) {
    if (onChange) onChange(text);
    setCharCount(text.length);
  }

  return (
    <ReactAriaTextField
      className={`bcds-react-aria-TextArea`}
      maxLength={maxLength}
      {...props}
    >
      {({ isRequired, isInvalid }) => (
        <>
          {label && <InputLabel isRequired={isRequired}>{label}</InputLabel>}
          <div className="bcds-react-aria-TextArea--Container">
            <ReactAriaTextArea
              className="bcds-react-aria-TextArea--Input"
              value={value}
              onChange={(e) => handleChange(e.target.value)}
            />
          </div>
          {description || maxLength ? (
            <div className="bcds-react-aria-TextArea--Description">
              {description && (
                <InputDescription>{description}</InputDescription>
              )}
              {maxLength && (
                <div className="bcds-react-aria-TextArea--Counter">
                  {charCount}/{maxLength}
                </div>
              )}
            </div>
          ) : null}
          {isInvalid && <ErrorMessage>{errorMessage}</ErrorMessage>}
        </>
      )}
    </ReactAriaTextField>
  );
}
