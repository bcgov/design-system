import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input, TextField } from "react-aria-components";

import InputLabel from "./InputLabel";

describe("InputLabel", () => {
  test("labels the field it is rendered inside", () => {
    render(
      <TextField>
        <InputLabel>Your name</InputLabel>
        <Input />
      </TextField>
    );
    expect(
      screen.getByRole("textbox", { name: "Your name" })
    ).toBeInTheDocument();
  });

  test("defaults to the medium size", () => {
    render(<InputLabel>Your name</InputLabel>);
    expect(screen.getByText("Your name")).toHaveClass(
      "bcds-react-aria-InputLabel",
      "medium"
    );
  });

  test("applies the small size", () => {
    render(<InputLabel size="small">Your name</InputLabel>);
    expect(screen.getByText("Your name")).toHaveClass("small");
  });

  test("does not render the required indicator by default", () => {
    render(<InputLabel>Your name</InputLabel>);
    expect(screen.queryByText("(required)")).not.toBeInTheDocument();
  });

  test("isRequired renders a visual-only '(required)' indicator", () => {
    render(
      <TextField isRequired>
        <InputLabel isRequired>Your name</InputLabel>
        <Input />
      </TextField>
    );
    expect(screen.getByText("(required)")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
    // The indicator is hidden from the accessible name; required state is
    // conveyed by the input itself
    const input = screen.getByRole("textbox", { name: "Your name" });
    expect(input).toBeRequired();
  });
});
