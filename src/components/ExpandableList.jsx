import React, { useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const expandedLists = new Set();

export function ExpandableList({ items, limit = 3, children }) {
  const location = useLocation();
  const listKey = JSON.stringify([
    location.key,
    limit,
    items.map(({ id }) => id),
  ]);
  const [expanded, setExpanded] = useState(() => expandedLists.has(listKey));
  const list = useRef(null);
  const restorePosition = useRef(false);
  useLayoutEffect(() => {
    if (!expanded && restorePosition.current) {
      restorePosition.current = false;
      list.current?.scrollIntoView({ block: "start" });
    }
  }, [expanded]);
  const hidden = items.length - limit;
  return (
    <div ref={list} className="expandable-list">
      {children(expanded ? items : items.slice(0, limit))}
      {hidden > 0 && (
        <div className="list-more">
          <button
            className="plain-button"
            type="button"
            aria-expanded={expanded}
            onClick={() => {
              restorePosition.current = expanded;
              if (expanded) expandedLists.delete(listKey);
              else expandedLists.add(listKey);
              setExpanded(!expanded);
            }}
          >
            {expanded ? "− 접기" : `+ 더보기 (${hidden})`}
          </button>
        </div>
      )}
    </div>
  );
}
