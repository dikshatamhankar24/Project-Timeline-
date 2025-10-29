import React, { useState, useEffect } from "react";
import type { TimelineTask } from "../../types/timeline.types";
import { Button } from "../primitives/Button";
import Input from "../primitives/Input";

interface TaskDetailSidebarProps {
  task: TimelineTask;
  onClose: () => void;
  onUpdate: (updatedTask: TimelineTask) => void;
}

export const TaskDetailSidebar: React.FC<TaskDetailSidebarProps> = ({
  task,
  onClose,
  onUpdate,
}) => {
  const [editedTask, setEditedTask] = useState<TimelineTask>(task);
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size for responsive layout
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSave = () => {
    onUpdate(editedTask);
    onClose();
  };

  return (
    <div
      className={`fixed top-0 ${isMobile ? "left-0 w-full h-full" : "right-0 w-[360px] h-full"} 
        bg-gradient-to-b from-slate-900/95 via-slate-800/95 to-slate-900/95
        text-gray-100 shadow-2xl border-l-2 border-gray-700
        animate-slideIn flex flex-col justify-between z-50 transition-all duration-500`}
      style={{
        borderTop: `4px solid ${task.color}`,
      }}
    >
      {/* Header */}
      <header
        className="flex justify-between items-center px-5 py-4 border-b border-gray-700 
          bg-slate-800/70 backdrop-blur-md"
      >
        <h2 className="text-lg font-bold tracking-tight">
          📝 Task Details
        </h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-red-400 text-lg font-bold transition-colors"
        >
          ✕
        </button>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-5">
        {/* Title */}
        <div>
          <label className="text-sm font-medium text-gray-400 mb-1 block">
            Task Title
          </label>
          <Input
            value={editedTask.title}
            onChange={(e) =>
              setEditedTask({ ...editedTask, title: e.target.value })
            }
            className="bg-slate-800 border-gray-700 text-gray-100"
          />
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-400 mb-1 block">
              Start Date
            </label>
            <Input
              type="date"
              value={new Date(editedTask.startDate).toISOString().split("T")[0]}
              onChange={(e) =>
                setEditedTask({
                  ...editedTask,
                  startDate: new Date(e.target.value),
                })
              }
              className="bg-slate-800 border-gray-700 text-gray-100"
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-400 mb-1 block">
              End Date
            </label>
            <Input
              type="date"
              value={new Date(editedTask.endDate).toISOString().split("T")[0]}
              onChange={(e) =>
                setEditedTask({
                  ...editedTask,
                  endDate: new Date(e.target.value),
                })
              }
              className="bg-slate-800 border-gray-700 text-gray-100"
            />
          </div>
        </div>

        {/* Progress */}
        <div>
          <label className="text-sm font-medium text-gray-400 mb-1 block">
            Progress
          </label>
          <input
            type="range"
            min={0}
            max={100}
            value={editedTask.progress}
            onChange={(e) =>
              setEditedTask({
                ...editedTask,
                progress: Number(e.target.value),
              })
            }
            className="w-full accent-indigo-400"
            style={{ accentColor: task.color }}
          />
          <p className="text-xs mt-1 text-gray-400">
            {editedTask.progress}% complete
          </p>
        </div>

        {/* Color Picker */}
        <div>
          <label className="text-sm font-medium text-gray-400 mb-1 block">
            Task Color
          </label>
          <input
            type="color"
            value={editedTask.color}
            onChange={(e) =>
              setEditedTask({ ...editedTask, color: e.target.value })
            }
            className="w-10 h-6 cursor-pointer rounded border border-gray-600"
          />
        </div>

        {/* Milestone */}
        <div className="flex items-center gap-2 mt-3">
          <input
            type="checkbox"
            checked={editedTask.isMilestone}
            onChange={(e) =>
              setEditedTask({ ...editedTask, isMilestone: e.target.checked })
            }
            className="accent-indigo-400"
          />
          <label className="text-sm text-gray-300">Mark as milestone</label>
        </div>
      </div>

      {/* Footer Buttons */}
      <footer className="px-5 py-4 border-t border-gray-700 bg-slate-800/70 flex justify-end gap-3">
        <Button
          onClick={onClose}
          className="bg-gray-600 hover:bg-gray-700 text-sm"
        >
          Cancel
        </Button>
        <Button
          onClick={handleSave}
          className="bg-indigo-600 hover:bg-indigo-700 text-sm"
        >
          💾 Save Changes
        </Button>
      </footer>
    </div>
  );
};
