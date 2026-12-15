import type { JSX } from "react";
/**
 * This component wraps React Aria's DateSegment in order to apply the "PCT" time zone label in TimeField and DatePicker.
 */

import {
  DateSegment as ReactAriaDateSegment,
  DateSegmentProps,
} from "react-aria-components";

import useTimeZoneLabel from "../../hooks/useTimeZoneLabel";
import normalizeDateLiteral from "../../utils/normalizeDateLiteral";

export default function DateSegment(props: DateSegmentProps): JSX.Element {
  const timeZoneLabel = useTimeZoneLabel();

  return (
    <ReactAriaDateSegment {...props}>
      {({ type, text }) => {
        if (type === "timeZoneName") return timeZoneLabel ?? text;
        if (type === "literal") return normalizeDateLiteral(text);
        return text;
      }}
    </ReactAriaDateSegment>
  );
}
