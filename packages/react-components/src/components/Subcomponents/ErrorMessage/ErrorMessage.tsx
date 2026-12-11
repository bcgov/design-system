import type { JSX } from "react";
import {
  FieldError as ReactAriaFieldError,
  FieldErrorProps,
} from "react-aria-components";

import "./ErrorMessage.css";
import SvgExclamationIcon from "../../Icons/SvgExclamationIcon";

export default function ErrorMessage({
  children,
  ...props
}: FieldErrorProps): JSX.Element {
  return (
    <ReactAriaFieldError className="bcds-react-aria-ErrorMessage" {...props}>
      <>
        <SvgExclamationIcon />
        {children}
      </>
    </ReactAriaFieldError>
  );
}
