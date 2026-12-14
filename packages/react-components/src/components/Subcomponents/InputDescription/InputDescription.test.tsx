import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input, Label, TextField } from "react-aria-components";

import InputDescription from "./InputDescription";

describe("InputDescription", () => {
  test("renders its content", () => {
    render(<InputDescription>First and last name</InputDescription>);
    expect(screen.getByText("First and last name")).toHaveClass(
      "bcds-react-aria-InputDescription"
    );
  });

  test("is exposed as the accessible description of its field", () => {
    render(
      <TextField>
        <Label>Your name</Label>
        <Input />
        <InputDescription>First and last name</InputDescription>
      </TextField>
    );
    expect(screen.getByRole("textbox")).toHaveAccessibleDescription(
      "First and last name"
    );
  });
});
