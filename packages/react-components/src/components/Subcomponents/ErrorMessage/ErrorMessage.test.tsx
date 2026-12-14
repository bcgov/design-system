import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input, Label, TextField } from "react-aria-components";
import type { FieldErrorProps } from "react-aria-components";

import ErrorMessage from "./ErrorMessage";

function renderField(
  children: FieldErrorProps["children"],
  { isInvalid = true }: { isInvalid?: boolean } = {}
) {
  return render(
    <TextField isInvalid={isInvalid}>
      <Label>Your website</Label>
      <Input />
      <ErrorMessage>{children}</ErrorMessage>
    </TextField>
  );
}

describe("ErrorMessage", () => {
  test("renders the message with an icon when the field is invalid", () => {
    renderField("Enter a URL");
    const error = screen.getByText("Enter a URL");
    expect(error).toHaveClass("bcds-react-aria-ErrorMessage");
    expect(error.querySelector("svg")).toBeInTheDocument();
  });

  test("is exposed as the accessible description of its field", () => {
    renderField("Enter a URL");
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
      "Enter a URL"
    );
  });

  test("renders nothing when the field is valid", () => {
    renderField("Enter a URL", { isInvalid: false });
    expect(screen.queryByText("Enter a URL")).not.toBeInTheDocument();
  });

  test("resolves the validation callback form", () => {
    renderField((validation) =>
      validation.isInvalid ? "Enter a URL" : "unexpected"
    );
    expect(screen.getByText("Enter a URL")).toBeInTheDocument();
  });
});
