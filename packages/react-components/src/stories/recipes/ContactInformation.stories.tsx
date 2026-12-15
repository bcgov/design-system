import type { Meta, StoryObj } from "@storybook/react-vite";

import { Form, Select, TextField } from "../../components";
import { FormProps } from "@/components/Form";

import "./Form.css";

const meta = {
  title: "Recipes/Contact information",
  component: Form,
  parameters: {
    layout: "centered",
  },
  argTypes: {
    validationBehavior: {
      options: ["native", "aria"],
      control: { type: "radio" },
      description: "Defaults to 'native'",
    },
    className: {
      control: { type: "text" },
      description: "Apply CSS class to form",
    },
  },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ContactInformationTemplate: Story = {
  args: { validationBehavior: "native", className: "bcds-react-aria-Form" },
  render: ({ ...args }: FormProps) => <Form {...args}></Form>,
};

export const FullName: Story = {
  args: { validationBehavior: "native" },
  render: ({ ...args }: FormProps) => (
    <Form {...args}>
      <TextField
        label="Full name"
        name="fullname"
        id="fullname"
        autoComplete="name"
        isRequired
      />
    </Form>
  ),
};

export const LegalName: Story = {
  args: { validationBehavior: "native" },
  render: ({ ...args }: FormProps) => (
    <Form {...args}>
      <fieldset className="horizontal">
        <legend>Legal name</legend>
        <TextField
          label="Given name"
          name="firstname"
          id="firstname"
          autoComplete="given-name"
        />
        <TextField
          label="Middle names"
          name="middlename"
          id="middlename"
          autoComplete="additional-name"
        />
        <TextField
          label="Family name"
          name="lastname"
          id="lastname"
          autoComplete="family-name"
          isRequired
        />
      </fieldset>
    </Form>
  ),
};

export const MailingAddress: Story = {
  args: { validationBehavior: "native" },
  render: ({ ...args }: FormProps) => (
    <Form {...args}>
      <fieldset className="vertical">
        <legend>Mailing address</legend>
        <TextField
          label="Street address"
          name="streetaddress"
          id="streetaddress"
          autoComplete="street-address"
          isRequired
        />
        <TextField
          label="City"
          name="city"
          id="city"
          autoComplete="address-level2"
          isRequired
        />
        <Select
          label="Province"
          items={[
            { id: "AB", label: "Alberta" },
            { id: "BC", label: "British Columbia" },
            { id: "MB", label: "Manitoba" },
            { id: "NB", label: "New Brunswick" },
            { id: "NL", label: "Newfoundland and Labrador" },
            { id: "NS", label: "Nova Scotia" },
            { id: "ON", label: "Ontario" },
            { id: "PE", label: "Prince Edward Island" },
            { id: "QC", label: "Quebec" },
            { id: "SK", label: "Saskatchewan" },
            { id: "NT", label: "Northwest Territories" },
            { id: "NU", label: "Nunavut" },
            { id: "YT", label: "Yukon" },
          ]}
        />
        <TextField
          label="Postal code"
          name="postalcode"
          id="postalcode"
          autoComplete="postal-code"
          isRequired
        />
      </fieldset>
    </Form>
  ),
};
