import type { JSX } from "react";
import { Text, TextProps } from "react-aria-components";

import "./InputDescription.css";

export default function InputDescription({ children }: TextProps): JSX.Element {
  return (
    <Text className="bcds-react-aria-InputDescription" slot="description">
      {children}
    </Text>
  );
}
