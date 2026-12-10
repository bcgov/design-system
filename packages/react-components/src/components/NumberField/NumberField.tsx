"use client";

import type { JSX } from "react";
import {
  NumberField as ReactAriaNumberField,
  NumberFieldProps as ReactAriaNumberFieldProps,
  NumberFieldRenderProps as ReactAriaNumberFieldRenderProps,
  FieldError,
  Group,
  Input,
  Label,
  ValidationResult,
} from "react-aria-components";

import Button from "../Button";
import SvgExclamationIcon from "../Icons/SvgExclamationIcon";
import SvgMinusIcon from "../Icons/SvgMinusIcon";
import SvgPlusIcon from "../Icons/SvgPlusIcon";
import Text from "../Text";

import "./NumberField.css";

interface NumberFieldProps extends ReactAriaNumberFieldProps {
  /* Set the size of the input field and typography */
  size?: "small" | "medium";
  /* Label text above the input field */
  label?: string;
  /* Helper text below the input field */
  description?: string;
  /* Used for data validation and error handling */
  errorMessage?: string | ((validation: ValidationResult) => string);
}

export default function NumberField({
  size = "medium",
  label,
  description,
  minValue = 0,
  errorMessage,
  ...props
}: NumberFieldProps): JSX.Element {
  return (
    <ReactAriaNumberField
      className={`bcds-react-aria-NumberField ${size}`}
      minValue={minValue}
      {...props}
    >
      {({ isRequired, isInvalid }: ReactAriaNumberFieldRenderProps) => (
        <>
          {label && (
            <Label className="bcds-react-aria-NumberField--Label">
              {label}
              {isRequired && (
                <span className="bcds-react-aria-NumberField--Label required">
                  (required)
                </span>
              )}
            </Label>
          )}

          <Group className="bcds-react-aria-NumberField--Group">
            <div className="bcds-react-aria-NumberField--Button">
              {size == "small" ? (
                <Button
                  size="small"
                  slot="decrement"
                  variant="tertiary"
                  isIconButton
                >
                  <SvgMinusIcon />
                </Button>
              ) : (
                <Button slot="decrement" variant="tertiary" isIconButton>
                  <SvgMinusIcon />
                </Button>
              )}
            </div>
            <div className="bcds-react-aria-NumberField--InputContainer">
              <Input className="bcds-react-aria-NumberField--Input" />
              {isInvalid && <SvgExclamationIcon />}
            </div>
            <div className="bcds-react-aria-NumberField--Button">
              {size == "small" ? (
                <Button
                  size="small"
                  slot="increment"
                  variant="tertiary"
                  isIconButton
                >
                  <SvgPlusIcon />
                </Button>
              ) : (
                <Button slot="increment" variant="tertiary" isIconButton>
                  <SvgPlusIcon />
                </Button>
              )}
            </div>
          </Group>
          {description && (
            <Text
              className="bcds-react-aria-NumberField--Description"
              slot="description"
            >
              {description}
            </Text>
          )}
          {isInvalid && (
            <FieldError className="bcds-react-aria-NumberField--Error">
              {errorMessage}
            </FieldError>
          )}
        </>
      )}
    </ReactAriaNumberField>
  );
}
