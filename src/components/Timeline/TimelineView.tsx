import React, { useState } from "react";
import type { TimelineViewProps, TimelineTask } from "../../types/timeline.types";
import TimelineGrid from "./TimelineGrid";
import { useTimeline } from "../../hooks/useTimeline";
import { TaskDetailSidebar } from "./TaskDetailSidebar";
import { motion, AnimatePresence } from "framer-motion";

import "../../styles/global.css";
import "../../styles/animation.css";
import "./timeline.css";

const teamColors = {
  "Frontend Team": "border-l-4 border-blue-500",
  "Backend Team": "border-l-4 border-green-500",
  "Design Team": "border-l-4 border-pink-500",
};

const TimelineView: React.FC<TimelineViewProps> = ({
  rows,
  tasks,
  startDate,
  endDate,
  viewMode,
  onTaskUpdate,
  onTaskMove,
}) => {
  const { pixelsPerDay, todayPosition } = useTimeline(startDate, endDate, viewMode);
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [expandedTeams, setExpandedTeams] = useState<string[]>([]);
  const [showSidebar, setShowSidebar] = useState<boolean>(true);

  // ✅ Toggle team
  const toggleTeam = (rowId: string) => {
    setExpandedTeams((prev) =>
      prev.includes(rowId) ? prev.filter((id) => id !== rowId) : [...prev, rowId]
    );
  };

  // ✅ Task update
  const handleTaskUpdateWrapper = (task: TimelineTask) => onTaskUpdate(task.id, task);

  // ✅ Move task
  const handleTaskMoveWrapper = (
    taskId: string,
    newStartDate: Date,
    newEndDate: Date
  ) => {
    const task = tasks[taskId];
    if (task) onTaskMove(taskId, task.rowId, newStartDate);
  };

  // ✅ DELETE (persistent)
  const handleDeleteTask = (taskId: string) => {
    if (!confirm("Are you sure you want to delete this task permanently?")) return;

    // 1️⃣ Remove from tasks
    const updatedTasks = { ...tasks };
    const rowId = updatedTasks[taskId]?.rowId;
    delete updatedTasks[taskId];

    // 2️⃣ Remove from rows
    const updatedRows = rows.map((r) =>
      r.id === rowId ? { ...r, tasks: r.tasks.filter((id) => id !== taskId) } : r
    );

    // 3️⃣ Save to localStorage
    localStorage.setItem("timeline-tasks", JSON.stringify(updatedTasks));
    localStorage.setItem("timeline-rows", JSON.stringify(updatedRows));

    // 4️⃣ Update UI
    window.location.reload();
  };

  const selectedTask = selectedTaskId ? tasks[selectedTaskId] : undefined;
  const tasksArray = Object.values(tasks);

  return (
    <div className="flex flex-col md:flex-row w-full h-full min-h-[600px] rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-xl transition-all duration-500">

      {/* 🔹 Mobile Header */}
      <div className="md:hidden flex justify-between items-center px-4 py-3 bg-indigo-600 text-white shadow-md">
        <h2 className="text-lg font-semibold">Teams</h2>
        <button
          onClick={() => setShowSidebar(!showSidebar)}
          className="bg-white text-indigo-600 rounded-md px-3 py-1 text-sm font-medium hover:bg-gray-100"
        >
          {showSidebar ? "Close" : "Open"}
        </button>
      </div>

      {/* 🔹 Sidebar */}
      <AnimatePresence>
        {showSidebar && (
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 120, damping: 15 }}
            className="fixed md:static top-0 left-0 h-full md:h-auto w-[80%] md:w-72 bg-gradient-to-b from-white to-indigo-50 dark:from-slate-900 dark:to-slate-800 border-r border-gray-200 dark:border-gray-700 z-50 md:z-0 shadow-2xl md:shadow-none flex flex-col py-5 overflow-y-auto"
          >
            <h2 className="px-5 pb-3 text-sm font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 border-b border-gray-300 dark:border-gray-600">
              Teams
            </h2>

            {rows.map((row) => (
              <motion.div
                key={row.id}
                whileHover={{ scale: 1.02 }}
                className={`mx-3 mt-3 rounded-xl border ${teamColors[row.label as keyof typeof teamColors]} dark:bg-slate-800 transition-all duration-200`}
              >
                <button
                  onClick={() => toggleTeam(row.id)}
                  className="w-full flex justify-between items-center px-4 py-3 text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400"
                >
                  {row.label}
                  <span className="text-lg">
                    {expandedTeams.includes(row.id) ? "▾" : "▸"}
                  </span>
                </button>

                <div
                  className={`transition-all overflow-hidden duration-500 ease-in-out transform ${
                    expandedTeams.includes(row.id)
                      ? "max-h-[500px] opacity-100 translate-y-0"
                      : "max-h-0 opacity-0 -translate-y-2"
                  }`}
                >
                  {row.tasks.length > 0 ? (
                    <ul className="px-4 pb-3 text-xs text-gray-700 dark:text-gray-300 space-y-3 mt-2">
                      {row.tasks.map((taskId) => {
                        const task = tasks[taskId];
                        if (!task) return null;
                        return (
                          <li
                            key={taskId}
                            className="flex flex-col gap-1 border-l-2 pl-3 pb-2 hover:bg-indigo-50 dark:hover:bg-gray-800 rounded-md transition-all"
                            style={{ borderColor: task.color }}
                          >
                            <div className="flex justify-between items-center">
                              <span
                                className="text-[13px] cursor-pointer hover:text-indigo-600 dark:hover:text-indigo-400 truncate"
                                onClick={() => setSelectedTaskId(task.id)}
                                title={task.title}
                              >
                                {task.title}
                              </span>
                              <div className="flex items-center gap-2">
                                <input
                                  type="color"
                                  value={task.color}
                                  onChange={(e) =>
                                    onTaskUpdate(task.id, { color: e.target.value })
                                  }
                                  className="w-4 h-4 rounded cursor-pointer"
                                />
                                <button
                                  onClick={() => handleDeleteTask(task.id)}
                                  className="text-red-500 hover:text-red-700 text-xs font-bold"
                                >
                                  ✕
                                </button>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <input
                                type="range"
                                min={0}
                                max={100}
                                value={task.progress}
                                onChange={(e) =>
                                  onTaskUpdate(task.id, {
                                    progress: Number(e.target.value),
                                  })
                                }
                                className="w-full"
                                style={{ accentColor: task.color }}
                              />
                              <span className="text-[11px] text-gray-500 w-8">
                                {task.progress}%
                              </span>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="px-4 pb-3 text-xs italic text-gray-500 dark:text-gray-400">
                      No tasks yet
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.aside>
        )}
      </AnimatePresence>

      {/* 🔹 Overlay for mobile */}
      <AnimatePresence>
        {showSidebar && (
          <motion.div
            className="fixed inset-0 bg-black/30 backdrop-blur-sm md:hidden z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowSidebar(false)}
          />
        )}
      </AnimatePresence>

      {/* 🔹 Timeline */}
      <main className="flex-1 overflow-x-auto relative bg-gradient-to-br from-indigo-50 via-blue-50 to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 p-3 sm:p-4">
        <div className="sticky top-0 z-10 flex border-b border-gray-300 dark:border-gray-700 bg-white/70 dark:bg-gray-900/70 backdrop-blur-md overflow-x-auto">
          {Array.from(
            { length: Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) },
            (_, i) => {
              const date = new Date(startDate);
              date.setDate(startDate.getDate() + i);
              const isWeekend = date.getDay() === 0 || date.getDay() === 6;

              return (
                <div
                  key={i}
                  className={`min-w-[70px] sm:min-w-[80px] text-[11px] sm:text-xs text-center py-2 border-r border-gray-300 dark:border-gray-600 font-medium ${
                    isWeekend
                      ? "bg-gradient-to-b from-indigo-600/40 to-purple-600/40 text-indigo-50 font-semibold"
                      : "bg-white/10 dark:bg-gray-800/50 text-gray-700 dark:text-gray-300 hover:bg-blue-600/30 hover:text-white"
                  }`}
                >
                  {date.toLocaleDateString("en-US", {
                    day: "2-digit",
                    month: "short",
                  })}
                </div>
              );
            }
          )}
        </div>

        <div className="relative mt-3 sm:mt-4">
          <TimelineGrid
            rows={rows}
            tasks={tasksArray}
            startDate={startDate}
            endDate={endDate}
            viewMode={viewMode}
            pixelsPerDay={pixelsPerDay}
            onTaskUpdate={handleTaskUpdateWrapper}
            onTaskMove={handleTaskMoveWrapper}
            selectedTaskId={selectedTaskId || undefined}
            onTaskClick={(task) => setSelectedTaskId(task.id)}
          />

          {/* Today Line */}
          <div
            className="absolute top-0 bottom-0 border-l-2 border-rose-500 animate-pulseLine"
            style={{ left: `${todayPosition}px` }}
          >
            <div className="absolute -top-4 left-[-14px] bg-rose-500 text-white text-[10px] px-1 rounded-b-sm shadow-sm">
              Today
            </div>
          </div>
        </div>

        {selectedTask && (
          <TaskDetailSidebar
            task={selectedTask}
            onClose={() => setSelectedTaskId(null)}
            onUpdate={handleTaskUpdateWrapper}
          />
        )}
      </main>
    </div>
  );
};

export default TimelineView;
