import React from "react";
import { useSearchParams } from "react-router-dom";
import { ContentGrid } from "./ContentCards.jsx";
import { ExpandableList } from "./ExpandableList.jsx";
import { matchesCrewSchedule } from "../utils/crewSchedule.js";

const options = [
  ["all", "전체"],
  ["weekday", "평일"],
  ["weekend", "주말"],
  ["morning", "오전"],
  ["afternoon", "오후"],
  ["evening", "저녁"],
];

export function CrewScheduleList({
  items,
  scope,
  activity,
  action,
  children,
  limit = 3,
}) {
  const [params, setParams] = useSearchParams();
  const requested = params.get("schedule");
  const schedule = options.some(([id]) => id === requested) ? requested : "all";
  function setSchedule(id) {
    const next = new URLSearchParams(params);
    if (id === "all") next.delete("schedule");
    else next.set("schedule", id);
    setParams(next, { replace: true });
  }
  const filtered = items.filter(({ date }) =>
    matchesCrewSchedule(date, schedule),
  );

  return (
    <>
      <div className="section-heading crew-schedule-heading">
        <h2>
          STRONGER <em>TOGETHER.</em>
        </h2>
        <div className="filters" role="group" aria-label="모임 일정 필터">
          {options.map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={schedule === id}
              onClick={() => setSchedule(id)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      {children}
      <ExpandableList
        key={`${scope}:${schedule}`}
        items={filtered}
        limit={limit}
      >
        {(visible) =>
          visible.length ? (
            <ContentGrid
              items={visible}
              type="community"
              activity={activity}
              action={action}
            />
          ) : (
            <p className="empty-state">선택한 조건에 맞는 모임이 없습니다.</p>
          )
        }
      </ExpandableList>
    </>
  );
}
