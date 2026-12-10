"use client";

import type { JSX } from "react";
import {
  Button as ReactAriaButton,
  ButtonProps as ReactAriaButtonProps,
} from "react-aria-components";

import "./Button.css";

export interface ButtonProps extends ReactAriaButtonProps {
  /**
   * Defaults to `medium`. `small` is shorter vertically.
   */
  size?: "xsmall" | "small" | "medium" | "large";
  /**
   * Defaults to `primary`.
   */
  variant?: "primary" | "secondary" | "tertiary" | "link";
  /**
   * For destructive/deletion actions.
   */
  danger?: boolean;
  /**
   * If true, renders a square button intended for a single icon.
   */
  isIconButton?: boolean;
}

export default function Button({
  size = "medium",
  variant = "primary",
  danger = false,
  isIconButton = false,
  ...props
}: ButtonProps): JSX.Element {
  return (
    <ReactAriaButton
      className={`bcds-react-aria-Button ${size} ${variant} ${
        danger ? "danger" : ""
      } ${isIconButton ? "icon" : ""}`}
      {...props}
    />
  );
}
