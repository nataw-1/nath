"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type React from "react";
import { useMemo, useState } from "react";

export interface ContributionData {
  count: number;
  date: string;
  level: number;
}

type ContributionGraphStyle = React.CSSProperties & {
  "--graph-empty"?: string;
  "--graph-1"?: string;
  "--graph-2"?: string;
  "--graph-3"?: string;
  "--graph-4"?: string;
};

export interface ContributionGraphProps {
  className?: string;
  colorScale?: readonly [string, string, string, string, string];
  data?: ContributionData[];
  dataLabel?: string;
  showLegend?: boolean;
  showTooltips?: boolean;
  year?: number;
}

const WEEKS_IN_YEAR = 53;
const DAYS_IN_WEEK = 7;
const DAY_MS = 24 * 60 * 60 * 1000;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const COLORS = [
  "contribution-graph__cell--level-0",
  "contribution-graph__cell--level-1",
  "contribution-graph__cell--level-2",
  "contribution-graph__cell--level-3",
  "contribution-graph__cell--level-4",
];
const LEVELS = [0, 1, 2, 3, 4];

type MonthHeader = { month: string; colspan: number; startWeek: number };

function dateKey(date: Date) {
  return date.toISOString().slice(0, 10);
}

function formatDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
    weekday: "long",
    year: "numeric",
  });
}

function contributionText(count: number) {
  if (count === 0) return "No contributions";
  return `${count} ${count === 1 ? "contribution" : "contributions"}`;
}

function makeMonthHeaders(year: number): MonthHeader[] {
  const headers: MonthHeader[] = [];
  const janFirst = new Date(Date.UTC(year, 0, 1));
  const firstSunday = new Date(janFirst);
  firstSunday.setUTCDate(janFirst.getUTCDate() - janFirst.getUTCDay());
  let currentMonth = -1;
  let startWeek = 0;
  let span = 0;

  for (let week = 0; week < WEEKS_IN_YEAR; week += 1) {
    const weekDate = new Date(firstSunday.getTime() + week * DAYS_IN_WEEK * DAY_MS);
    const month = week === 0 ? 0 : weekDate.getUTCFullYear() === year ? weekDate.getUTCMonth() : -1;
    if (month !== currentMonth) {
      if (span > 0) {
        headers.push({ month: currentMonth < 0 ? "" : MONTHS[currentMonth], colspan: span, startWeek });
      }
      currentMonth = month;
      startWeek = week;
      span = 1;
    } else {
      span += 1;
    }
  }
  if (span > 0) {
    headers.push({ month: currentMonth < 0 ? "" : MONTHS[currentMonth], colspan: span, startWeek });
  }
  return headers;
}

export function ContributionGraph({
  colorScale,
  data = [],
  dataLabel = "Contribution data",
  year = new Date().getFullYear(),
  className = "",
  showLegend = true,
  showTooltips = true,
}: ContributionGraphProps) {
  const [hoveredDay, setHoveredDay] = useState<ContributionData | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const reduceMotion = useReducedMotion();

  const dataByDate = useMemo(() => new Map(data.map((item) => [item.date, item])), [data]);
  const yearData = useMemo(() => {
    const firstDate = new Date(Date.UTC(year, 0, 1));
    const lastDate = new Date(Date.UTC(year, 11, 31));
    const firstSunday = new Date(firstDate);
    firstSunday.setUTCDate(firstDate.getUTCDate() - firstDate.getUTCDay());
    const days: ContributionData[] = [];

    for (let week = 0; week < WEEKS_IN_YEAR; week += 1) {
      for (let day = 0; day < DAYS_IN_WEEK; day += 1) {
        const current = new Date(firstSunday.getTime() + (week * DAYS_IN_WEEK + day) * DAY_MS);
        if (current < firstDate || current > lastDate) {
          days.push({ count: 0, date: "", level: 0 });
          continue;
        }
        const key = dateKey(current);
        const entry = dataByDate.get(key);
        const count = Math.max(0, Math.floor(entry?.count ?? 0));
        const level = Math.min(4, Math.max(0, Math.floor(entry?.level ?? 0)));
        days.push({ count, date: key, level });
      }
    }
    return days;
  }, [dataByDate, year]);

  const monthHeaders = useMemo(() => makeMonthHeaders(year), [year]);
  const graphStyle: ContributionGraphStyle | undefined = colorScale
    ? {
        "--graph-empty": colorScale[0],
        "--graph-1": colorScale[1],
        "--graph-2": colorScale[2],
        "--graph-3": colorScale[3],
        "--graph-4": colorScale[4],
      }
    : undefined;

  const tooltipText = (day: ContributionData) =>
    `${formatDate(day.date)}: ${contributionText(day.count)}. ${dataLabel}`;

  const handleDayHover = (day: ContributionData, event: React.MouseEvent<HTMLTableCellElement>) => {
    if (!showTooltips || !day.date) return;
    const x = Math.min(event.clientX + 12, window.innerWidth - 250);
    const y = Math.max(event.clientY - 52, 8);
    setHoveredDay(day);
    setTooltipPosition({ x: Math.max(8, x), y });
  };

  return (
    <div className={`contribution-graph ${className}`.trim()} style={graphStyle}>
      <div className="contribution-graph__scroll">
        <table className="contribution-graph__table">
          <caption className="contribution-graph__sr-only">
            Contribution Graph for {year}. {dataLabel}.
          </caption>
          <thead>
            <tr>
              <th aria-hidden="true" className="contribution-graph__corner" scope="col" />
              {monthHeaders.map((header) => (
                <th
                  className="contribution-graph__month"
                  colSpan={header.colspan}
                  key={`${header.month}-${header.startWeek}`}
                  scope="col"
                >
                  {header.month}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DAYS.map((dayName, dayIndex) => (
              <tr key={dayName}>
                <th className="contribution-graph__day-label" scope="row">
                  {dayName}
                </th>
                {Array.from({ length: WEEKS_IN_YEAR }, (_week, weekIndex) => {
                  const day = yearData[weekIndex * DAYS_IN_WEEK + dayIndex];
                  if (!day?.date) {
                    return <td aria-hidden="true" className="contribution-graph__empty" key={`empty-${weekIndex}-${dayIndex}`} />;
                  }
                  const title = tooltipText(day);
                  return (
                    <td
                      className="contribution-graph__cell-wrap"
                      key={day.date}
                      onMouseEnter={(event) => handleDayHover(day, event)}
                      onMouseLeave={() => setHoveredDay(null)}
                      title={showTooltips ? title : undefined}
                    >
                      <motion.div
                        animate={{ opacity: 1, scale: 1 }}
                        aria-hidden="true"
                        className={`contribution-graph__cell ${COLORS[day.level]}`}
                        initial={reduceMotion ? false : { opacity: 0.35, scale: 0.72 }}
                        transition={reduceMotion ? { duration: 0 } : { delay: weekIndex * 0.006 + dayIndex * 0.012, duration: 0.24 }}
                        whileHover={reduceMotion ? undefined : { scale: 1.25 }}
                      />
                      <span className="contribution-graph__sr-only">{title}</span>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {showTooltips && hoveredDay ? (
          <motion.div
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            className="contribution-graph__tooltip"
            exit={reduceMotion ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, scale: 0.92 }}
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.92 }}
            key={hoveredDay.date}
            role="tooltip"
            style={{ left: tooltipPosition.x, top: tooltipPosition.y }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.16 }}
          >
            <strong>{contributionText(hoveredDay.count)}</strong>
            <span>{formatDate(hoveredDay.date)}</span>
            <small>{dataLabel}</small>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {showLegend ? (
        <div aria-label="Contribution levels" className="contribution-graph__legend">
          <span>Less</span>
          <div className="contribution-graph__legend-scale" aria-hidden="true">
            {LEVELS.map((level) => <span className={`contribution-graph__cell ${COLORS[level]}`} key={level} />)}
          </div>
          <span>More</span>
        </div>
      ) : null}
    </div>
  );
}

export default ContributionGraph;
