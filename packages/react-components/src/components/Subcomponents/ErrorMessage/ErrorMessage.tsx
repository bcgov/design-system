import type { JSX } from "react";
import {
  FieldError as ReactAriaFieldError,
  FieldErrorProps,
} from "react-aria-components";
import { composeRenderProps } from "react-aria-components/composeRenderProps";

import "./ErrorMessage.css";
import SvgExclamationIcon from "../../Icons/SvgExclamationIcon";

export default function ErrorMessage({
  children,
  ...props
}: FieldErrorProps): JSX.Element {
  return (
    <ReactAriaFieldError className="bcds-react-aria-ErrorMessage" {...props}>
      {/* Resolve function children (e.g. errorMessage={(validation) => ...})
          before wrapping, and fall back to native validation messages */}
      {composeRenderProps(children, (children, { defaultChildren }) => (
        <>
          <SvgExclamationIcon />
          {children ?? defaultChildren}
        </>
      ))}
    </ReactAriaFieldError>
  );
}
