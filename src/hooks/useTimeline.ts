import { useState, useCallback } from "react";

export type ViewMode = "day" | "week" | "month";

export interface TimelineState {
  viewMode: ViewMode;
  startDate: Date;
  endDate: Date;
  pixelsPerDay: number;
}

export function useTimeline(initialDate: Date): TimelineState & {
  zoomIn: () => void;
  zoomOut: () => void;
  setViewMode: (mode: ViewMode) => void;
  scrollToToday: () => void;
} {
  const [state, setState] = useState<TimelineState>({
    viewMode: "week",
    startDate: new Date(initialDate.getFullYear(), initialDate.getMonth(), 1),
    endDate: new Date(initialDate.getFullYear(), initialDate.getMonth() + 1, 0),
    pixelsPerDay: 40,
  });

  const zoomIn = useCallback(() => {
    setState(prev => {
      if (prev.viewMode === "month") return { ...prev, viewMode: "week", pixelsPerDay: 80 };
      if (prev.viewMode === "week") return { ...prev, viewMode: "day", pixelsPerDay: 40 };
      return prev;
    });
  }, []);

  const zoomOut = useCallback(() => {
    setState(prev => {
      if (prev.viewMode === "day") return { ...prev, viewMode: "week", pixelsPerDay: 80 };
      if (prev.viewMode === "week") return { ...prev, viewMode: "month", pixelsPerDay: 120 };
      return prev;
    });
  }, []);

  const setViewMode = useCallback((mode: ViewMode) => {
    setState(prev => {
      let pixelsPerDay = prev.pixelsPerDay;
      if (mode === "day") pixelsPerDay = 40;
      else if (mode === "week") pixelsPerDay = 80;
      else if (mode === "month") pixelsPerDay = 120;
      return { ...prev, viewMode: mode, pixelsPerDay };
    });
  }, []);

  const scrollToToday = useCallback(() => {
    // Logic to update the view centered on today (UI integration needed)
  }, []);

  return { ...state, zoomIn, zoomOut, setViewMode, scrollToToday };
}
