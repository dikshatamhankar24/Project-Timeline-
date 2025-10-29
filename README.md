# 🧭 Project Timeline

A clean and interactive **Project Timeline** built with **React**, **TypeScript**, and **Tailwind CSS** — designed to visually organize tasks across different teams like *Frontend*, *Backend*, and *Design*.

It helps track progress, deadlines, and dependencies in a simple, elegant timeline interface.



## 🚀 Features

✅ Interactive timeline grid with draggable tasks  
✅ Collapsible team panels for better organization  
✅ Task color customization and live progress tracking  
✅ Smooth animations using Framer Motion  
✅ “Today” line indicator for current date  
✅ Light & dark mode friendly  
✅ Fully responsive UI  
✅ Built entirely with React + TypeScript


## 🧩 Tech Stack

- ⚛️ **React (Vite + TypeScript)**
- 🎨 **Tailwind CSS**
- 🎞️ **Framer Motion**
- 🧠 **Custom Hooks** (for timeline, zoom, and drag logic)
- 🧰 **Modular Components Architecture**



## 📁 Folder Structure

src/
├─ assets/ 
│
├─ components/
│ ├─ Timeline/ 
│ │ ├─ TimelineView.tsx
│ │ ├─ TimelineGrid.tsx
│ │ ├─ TimelineRow.tsx
│ │ ├─ TaskBar.tsx
│ │ ├─ DependencyLine.tsx
│ │ ├─ TaskDetailSidebar.tsx
│ │ ├─ TimelineView.stories.tsx
│ │ └─ TimelineView.types.ts
│ │
│ ├─ primitives/ 
│ │ ├─ Button.tsx
│ │ ├─ Modal.tsx
│ │ └─ Slider.tsx
│
├─ hooks/
│ ├─ useTimeline.ts
│ ├─ useDragAndDrop.ts
│ ├─ useZoom.ts
│ └─ useScrollSync.ts
│
├─ utils/ 
│ ├─ date.utils.ts
│ ├─ position.utils.ts
│ ├─ dependency.utils.ts
│ ├─ validation.utils.ts
│ └─ formatting.utils.ts
│
├─ types/ 
│ └─ timeline.types.ts
│
├─ styles/
│ ├─ global.css
│ └─ animation.css
│
├─ App.tsx 
├─ App.css
├─ main.tsx 
└─ index.css
