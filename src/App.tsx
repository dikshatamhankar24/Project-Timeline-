import React, { useState, useEffect } from "react";
import TimelineView from "./components/Timeline/TimelineView";
import type { TimelineRow, TimelineTask } from "./types/timeline.types";
import { Modal } from "./components/primitives/Modal";
import { Button } from "./components/primitives/Button";
import Input from "./components/primitives/Input";
import Select from "./components/primitives/Select";

import "./styles/global.css";
import "./styles/animation.css";
import "./app.css";

const initialRows: TimelineRow[] = [
  { id: "row-1", label: "Frontend Team", tasks: ["task-1", "task-2"] },
  { id: "row-2", label: "Backend Team", tasks: ["task-3"] },
  { id: "row-3", label: "Design Team", tasks: ["task-4"] },
];

const initialTasks: Record<string, TimelineTask> = {
  "task-1": {
    id: "task-1",
    title: "UI Component Development",
    startDate: new Date(2024, 9, 1),
    endDate: new Date(2024, 9, 8),
    progress: 50,
    rowId: "row-1",
    dependencies: [],
    color: "#3b82f6",
    isMilestone: false,
  },
  "task-2": {
    id: "task-2",
    title: "Unit Testing",
    startDate: new Date(2024, 9, 10),
    endDate: new Date(2024, 9, 15),
    progress: 10,
    rowId: "row-1",
    dependencies: ["task-1"],
    color: "#0ea5e9",
    isMilestone: false,
  },
  "task-3": {
    id: "task-3",
    title: "API Integration",
    startDate: new Date(2024, 9, 1),
    endDate: new Date(2024, 9, 20),
    progress: 60,
    rowId: "row-2",
    dependencies: [],
    color: "#10b981",
    isMilestone: false,
  },
  "task-4": {
    id: "task-4",
    title: "Design Handoff",
    startDate: new Date(2024, 9, 5),
    endDate: new Date(2024, 9, 6),
    progress: 100,
    rowId: "row-3",
    dependencies: [],
    color: "#f59e0b",
    isMilestone: true,
  },
};

const months = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export default function App() {
  const [rows, setRows] = useState<TimelineRow[]>(() => {
    const saved = localStorage.getItem("timeline-rows");
    return saved ? JSON.parse(saved) : initialRows;
  });

  const [tasks, setTasks] = useState<Record<string, TimelineTask>>(() => {
    const saved = localStorage.getItem("timeline-tasks");
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.keys(parsed).forEach((k) => {
        parsed[k].startDate = new Date(parsed[k].startDate);
        parsed[k].endDate = new Date(parsed[k].endDate);
      });
      return parsed;
    }
    return initialTasks;
  });

  const [darkMode, setDarkMode] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(9);
  const [selectedYear, setSelectedYear] = useState(2024);

  const [newTask, setNewTask] = useState({
    title: "",
    rowId: "row-1",
    startDate: "",
    endDate: "",
    color: "#3b82f6",
  });

  const startDate = new Date(selectedYear, selectedMonth, 1);
  const endDate = new Date(selectedYear, selectedMonth + 1, 0);

  // 💾 persist
  useEffect(() => {
    localStorage.setItem("timeline-rows", JSON.stringify(rows));
  }, [rows]);

  useEffect(() => {
    localStorage.setItem("timeline-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ✅ UPDATE
  const handleTaskUpdate = (taskId: string, updates: Partial<TimelineTask>) => {
    setTasks((prev) => {
      const updated = {
        ...prev,
        [taskId]: { ...prev[taskId], ...updates },
      };
      localStorage.setItem("timeline-tasks", JSON.stringify(updated));
      return updated;
    });
  };

  // ✅ MOVE
  const handleTaskMove = (taskId: string, newRowId: string, newStartDate: Date) => {
    setTasks((prev) => {
      const old = prev[taskId];
      if (!old) return prev;
      const duration = old.endDate.getTime() - old.startDate.getTime();
      const newEnd = new Date(newStartDate.getTime() + duration);
      const updated = {
        ...prev,
        [taskId]: { ...old, startDate: newStartDate, endDate: newEnd, rowId: newRowId },
      };
      localStorage.setItem("timeline-tasks", JSON.stringify(updated));
      return updated;
    });
  };

  // ✅ ADD
  const addNewTask = () => {
    if (!newTask.title || !newTask.startDate || !newTask.endDate) {
      alert("Please fill all fields!");
      return;
    }
    const id = `task-${Date.now()}`;
    const newObj: TimelineTask = {
      id,
      title: newTask.title,
      startDate: new Date(newTask.startDate),
      endDate: new Date(newTask.endDate),
      progress: 0,
      rowId: newTask.rowId,
      dependencies: [],
      color: newTask.color,
      isMilestone: false,
    };

    setTasks((prev) => {
      const updated = { ...prev, [id]: newObj };
      localStorage.setItem("timeline-tasks", JSON.stringify(updated));
      return updated;
    });

    setRows((prev) => {
      const updated = prev.map((r) =>
        r.id === newTask.rowId ? { ...r, tasks: [...r.tasks, id] } : r
      );
      localStorage.setItem("timeline-rows", JSON.stringify(updated));
      return updated;
    });

    setNewTask({ title: "", rowId: "row-1", startDate: "", endDate: "", color: "#3b82f6" });
    setOpenModal(false);
  };

  // ✅ DELETE
  const handleTaskDelete = (taskId: string) => {
    if (!confirm("Delete this task permanently?")) return;
    const task = tasks[taskId];
    if (!task) return;

    const updatedRows = rows.map((r) =>
      r.id === task.rowId ? { ...r, tasks: r.tasks.filter((t) => t !== taskId) } : r
    );
    const { [taskId]: _, ...updatedTasks } = tasks;

    setRows(updatedRows);
    setTasks(updatedTasks);

    localStorage.setItem("timeline-rows", JSON.stringify(updatedRows));
    localStorage.setItem("timeline-tasks", JSON.stringify(updatedTasks));
  };

  // 🕓 MONTH SWITCH
  const handlePrevMonth = () => {
    if (selectedMonth === 0) {
      setSelectedMonth(11);
      setSelectedYear((y) => y - 1);
    } else setSelectedMonth((m) => m - 1);
  };
  const handleNextMonth = () => {
    if (selectedMonth === 11) {
      setSelectedMonth(0);
      setSelectedYear((y) => y + 1);
    } else setSelectedMonth((m) => m + 1);
  };

  return (
    <div className={`min-h-screen w-full ${darkMode ? "bg-gray-900 text-white" : "bg-gray-50 text-gray-900"}`}>
      <header className="flex flex-col sm:flex-row justify-between items-center p-6">
        <div>
          <h1 className="text-3xl font-bold text-indigo-500">Project Timeline / Gantt</h1>
          <p className="text-sm opacity-70">Plan and manage your team’s workflow</p>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => setOpenModal(true)} className="bg-indigo-600 hover:bg-indigo-700">
            ➕ Add Task
          </Button>
          <Button onClick={() => setDarkMode((p) => !p)} className="bg-gray-700 hover:bg-gray-600">
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </Button>
        </div>
      </header>

      {/* Month Navigation */}
      <div className="flex justify-center items-center gap-4 my-4">
        <Button onClick={handlePrevMonth}>⏮ Prev</Button>
        <span className="font-semibold">
          {months[selectedMonth]} {selectedYear}
        </span>
        <Button onClick={handleNextMonth}>Next ⏭</Button>
      </div>

      <main className="p-4 sm:p-6">
        <TimelineView
          rows={rows}
          tasks={tasks}
          startDate={startDate}
          endDate={endDate}
          viewMode="week"
          onTaskUpdate={handleTaskUpdate}
          onTaskMove={handleTaskMove}
          onTaskDelete={handleTaskDelete} // ✅ send delete function
        />
      </main>

      {/* Modal for adding task */}
      <Modal isOpen={openModal} onClose={() => setOpenModal(false)} title="Add New Task">
        <div className="space-y-4">
          <Input placeholder="Task Title" value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })} />
          <Select
            options={rows.map((r) => ({ label: r.label, value: r.id }))}
            value={newTask.rowId}
            onChange={(e) => setNewTask({ ...newTask, rowId: e.target.value })}
          />
          <div className="flex flex-col sm:flex-row gap-2">
            <Input type="date" value={newTask.startDate} onChange={(e) => setNewTask({ ...newTask, startDate: e.target.value })} />
            <Input type="date" value={newTask.endDate} onChange={(e) => setNewTask({ ...newTask, endDate: e.target.value })} />
          </div>
          <Input type="color" value={newTask.color} onChange={(e) => setNewTask({ ...newTask, color: e.target.value })} />
          <div className="flex justify-end gap-2">
            <Button onClick={() => setOpenModal(false)} className="bg-gray-500">Cancel</Button>
            <Button onClick={addNewTask} className="bg-indigo-600">Save Task</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
