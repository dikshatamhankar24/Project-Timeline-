
import React, { useState, useRef, useEffect } from "react";
import type { TimelineTask } from "../../types/timeline.types";

interface TaskBarProps {
  task: TimelineTask;
  position: { left: number; width: number };
  onDragStart: (taskId: string) => void;
  onDragEnd: () => void;
  onClick: (task: TimelineTask) => void;
  isSelected?: boolean;
}

export const TaskBar: React.FC<TaskBarProps> = ({
  task,
  position,
  onDragStart,
  onDragEnd,
  onClick,
  isSelected = false,
}) => {
  const [hover, setHover] = useState(false);
  const [textWidth, setTextWidth] = useState(100);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (textRef.current) {
      const width = textRef.current.scrollWidth + 90; // add padding space
      setTextWidth(width);
    }
  }, [task.title]);

  const isComplete = task.progress === 100;
  const barWidth = Math.max(position.width, textWidth); // ✅ makes it fit text
  const barColor = isComplete
    ? task.color
    : `linear-gradient(90deg, ${task.color} 0%, ${lighten(task.color, 25)} 100%)`;

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={task.title}
      className={`transition-all duration-200 ease-in-out select-none ${
        isSelected ? "ring-2 ring-indigo-400" : ""
      } shadow-sm cursor-pointer overflow-visible`}
      style={{
        left: position.left,
        width: barWidth,
        top: 8,
        height: task.isMilestone ? 24 : 36,
        background: barColor,
        position: "absolute",
        borderRadius: 10,
        boxShadow: "0 4px 12px rgba(15,23,42,0.1)",
        display: "flex",
        alignItems: "center",
        padding: "0 10px",
        gap: 8,
        transition: "all 0.3s ease",
      }}
      onMouseDown={() => onDragStart(task.id)}
      onMouseUp={onDragEnd}
      onClick={() => onClick(task)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Title + Progress */}
      <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1 }}>
        <span
          ref={textRef}
          style={{
            color: "white",
            fontSize: 13,
            fontWeight: 500,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {task.title}
        </span>

        {!task.isMilestone && (
          <span
            style={{
              fontSize: 11,
              fontWeight: 500,
              color: "rgba(255,255,255,0.9)",
              background: "rgba(0,0,0,0.2)",
              padding: "3px 7px",
              borderRadius: 20,
            }}
          >
            {task.progress}%
          </span>
        )}
      </div>

      {/* Progress line */}
      {!task.isMilestone && task.progress < 100 && (
        <div
          style={{
            position: "absolute",
            bottom: -6,
            left: 10,
            height: 6,
            width: "calc(100% - 20px)",
            borderRadius: 6,
            background: "rgba(255,255,255,0.15)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${task.progress}%`,
              height: "100%",
              background: "rgba(255,255,255,0.6)",
              borderRadius: 6,
              transition: "width 300ms ease",
            }}
          />
        </div>
      )}
    </div>
  );
};

// Helper
function lighten(hex: string, percent = 20) {
  try {
    const c = hex.replace("#", "");
    const num = parseInt(c, 16);
    let r = (num >> 16) + Math.round((255 - (num >> 16)) * (percent / 100));
    let g =
      ((num >> 8) & 0x00ff) +
      Math.round((255 - ((num >> 8) & 0x00ff)) * (percent / 100));
    let b =
      (num & 0x0000ff) +
      Math.round((255 - (num & 0x0000ff)) * (percent / 100));
    r = Math.min(255, r);
    g = Math.min(255, g);
    b = Math.min(255, b);
    return `#${((1 << 24) + (r << 16) + (g << 8) + b)
      .toString(16)
      .slice(1)}`;
  } catch {
    return hex;
  }
}
