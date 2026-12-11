import type { JSX } from "react";
import {
  NumberField as ReactAriaNumberField,
  NumberFieldProps as ReactAriaNumberFieldProps,
  NumberFieldRenderProps as ReactAriaNumberFieldRenderProps,
  Group,
  Input,
  ValidationResult,
} from "react-aria-components";

import Button from "../Button";
import InputLabel from "../Subcomponents/InputLabel";
import InputDescription from "../Subcomponents/InputDescription";
import ErrorMessage from "../Subcomponents/ErrorMessage";
import SvgMinusIcon from "../Icons/SvgMinusIcon";
import SvgPlusIcon from "../Icons/SvgPlusIcon";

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
            <InputLabel isRequired={isRequired} size={size}>
              {label}
            </InputLabel>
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
          {description && <InputDescription>{description}</InputDescription>}
          {isInvalid && <ErrorMessage>{errorMessage}</ErrorMessage>}
        </>
      )}
    </ReactAriaNumberField>
  );
}
