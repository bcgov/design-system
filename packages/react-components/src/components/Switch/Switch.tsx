"use client";

import type { JSX } from "react";
import {
  SwitchButton as ReactAriaSwitchButton,
  SwitchField as ReactAriaSwitchField,
  SwitchFieldProps as ReactAriaSwitchFieldProps,
  FieldError,
  ValidationResult,
  Text,
} from "react-aria-components";

import { composeRenderProps } from "react-aria-components/composeRenderProps";

import "./Switch.css";
import SvgExclamationIcon from "../Icons/SvgExclamationIcon";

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
          {description && (
            <Text
              className="bcds-react-aria-Switch--Description"
              slot="description"
            >
              {description}
            </Text>
          )}
          {isInvalid && (
            <div className="bcds-react-aria-Switch--Error">
              <SvgExclamationIcon />
              <FieldError>{errorMessage}</FieldError>
            </div>
          )}
        </>
      )}
    </ReactAriaSwitchField>
  );
}
