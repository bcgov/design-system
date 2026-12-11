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
    <div className="bcds-react-aria-ErrorMessage">
      <SvgExclamationIcon />
      <ReactAriaFieldError {...props}>{children}</ReactAriaFieldError>
    </div>
  );
}
