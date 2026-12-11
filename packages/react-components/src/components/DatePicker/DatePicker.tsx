import type { JSX } from "react";
import {
  DatePicker as ReactAriaDatePicker,
  DatePickerProps as ReactAriaDatePickerProps,
  DateValue,
  DateInput,
  Group,
  Popover,
  ValidationResult,
  I18nProvider,
} from "react-aria-components";

import "./DatePicker.css";
import Button from "../Button";
import Calendar from "../Calendar";
import DateSegment from "../DateSegment";
import Dialog from "../Dialog";
import ErrorMessage from "../Subcomponents/ErrorMessage";
import InputLabel from "../Subcomponents/InputLabel";
import InputDescription from "../Subcomponents/InputDescription";
import Separator from "../Separator";
import SvgCalendarIcon from "../Icons/SvgCalendarIcon";
import useDateFormatLabel from "../../hooks/useDateFormatLabel";

export interface DatePickerProps<
  T extends DateValue,
> extends ReactAriaDatePickerProps<T> {
  /* Set input and typography size. Defaults to `medium` */
  size?: "small" | "medium";
  /* Disable calendar button and popover */
  isCalendarDisabled?: boolean;
  /* Sets text label above input */
  label?: string;
  /* Sets optional description text below input */
  description?: string;
  /* Show date format in the description */
  showFormatHelpText?: boolean;
  /* Used for data validation and error handling */
  errorMessage?: string | ((validation: ValidationResult) => string);
  /* When true, uses the browser locale for date formatting and internationalization */
  isBrowserLocaleUsed?: boolean;
}

export type { DateValue };

export default function DatePicker<T extends DateValue>({
  size = "medium",
  label,
  description,
  errorMessage,
  showFormatHelpText = true,
  isCalendarDisabled = false,
  isBrowserLocaleUsed = false,
  ...props
}: DatePickerProps<T>): JSX.Element {
  const formatHelpText = useDateFormatLabel({ showFormatHelpText });
  const datePicker = (
    <ReactAriaDatePicker
      className={`bcds-react-aria-DatePicker ${size}`}
      {...props}
    >
      {({ isRequired, isInvalid }) => (
        <>
          {label && (
            <InputLabel isRequired={isRequired} size={size}>
              {label}
            </InputLabel>
          )}
          <Group className="bcds-react-aria-DatePicker--Group">
            <DateInput className="bcds-react-aria-DatePicker--Input">
              {(segment) => (
                <DateSegment
                  className="bcds-react-aria-DatePicker--Segment"
                  segment={segment}
                />
              )}
            </DateInput>
            {!isCalendarDisabled && (
              <>
                <Button size="xsmall" variant="secondary" isIconButton>
                  <SvgCalendarIcon />
                </Button>
                <Popover>
                  <Dialog isCloseable={false}>
                    <Calendar />
                  </Dialog>
                </Popover>
              </>
            )}
          </Group>
          {(description || showFormatHelpText) && (
            <InputDescription>
              {showFormatHelpText && (
                <>
                  {isBrowserLocaleUsed
                    ? formatHelpText
                    : "Format: year - month - day"}
                </>
              )}
              {showFormatHelpText && description && <Separator size="small" />}
              {description && description}
            </InputDescription>
          )}
          {isInvalid && <ErrorMessage>{errorMessage}</ErrorMessage>}
        </>
      )}
    </ReactAriaDatePicker>
  );

  return isBrowserLocaleUsed ? (
    datePicker
  ) : (
    <I18nProvider locale={"en-CA"}>{datePicker}</I18nProvider>
  );
}
