"use client";

import type { JSX } from "react";
import {
  Calendar as ReactAriaCalendar,
  CalendarCell as ReactAriaCalendarCell,
  CalendarGrid as ReactAriaCalendarGrid,
  CalendarProps,
  DateValue,
} from "react-aria-components";

import type { CalendarSelectionMode } from "react-aria-components/Calendar";
import { useDateFormatter } from "react-aria";

import "./Calendar.css";

import Button from "../Button";
import Heading from "../Heading";
import SvgChevronLeftIcon from "../Icons/SvgChevronLeftIcon";
import SvgChevronRightIcon from "../Icons/SvgChevronRightIcon";

export type { DateValue, CalendarSelectionMode };

export default function Calendar<M extends CalendarSelectionMode = "single">({
  visibleDuration = { months: 1 },
  ...props
}: CalendarProps<DateValue, M>): JSX.Element {
  const monthFormatter = useDateFormatter({
    month: "long",
    year: "numeric",
  });

  return (
    <ReactAriaCalendar
      className="bcds-react-aria-Calendar"
      visibleDuration={visibleDuration}
      {...props}
    >
      {({ state }) =>
        [...Array(visibleDuration.months).keys()].map((i) => (
          <div key={i} className="bcds-react-aria-Calendar--GridContainer">
            <div className="bcds-react-aria-Calendar--Header">
              <div className="bcds-react-aria-Calendar--HeaderButton">
                {i === 0 && (
                  <Button
                    slot="previous"
                    size="xsmall"
                    variant="tertiary"
                    isIconButton
                  >
                    <SvgChevronLeftIcon />
                  </Button>
                )}
              </div>
              <Heading>
                {monthFormatter.format(
                  state.visibleRange.start
                    .add({ months: i })
                    .toDate(state.timeZone)
                )}
              </Heading>
              <div className="bcds-react-aria-Calendar--HeaderButton">
                {i === (visibleDuration.months ?? 1) - 1 && (
                  <Button
                    slot="next"
                    size="xsmall"
                    variant="tertiary"
                    isIconButton
                  >
                    <SvgChevronRightIcon />
                  </Button>
                )}
              </div>
            </div>
            <ReactAriaCalendarGrid
              offset={{ months: i }}
              className={`bcds-react-aria-Calendar--Grid`}
              weekdayStyle="short"
            >
              {(date) => (
                <ReactAriaCalendarCell
                  className="bcds-react-aria-Calendar--Cell"
                  date={date}
                />
              )}
            </ReactAriaCalendarGrid>
          </div>
        ))
      }
    </ReactAriaCalendar>
  );
}
