# Task Manager - Architecture Diagram

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         USER INTERFACE (Browser)                        │
│                             index.html                                  │
└─────────────────────────────────────────────────────────────────────────┘
                                    △
                                    │
                    ┌───────────────┼───────────────┐
                    │               │               │
              CSS Stylesheets       │        JavaScript
              (Browser Styling)     │        (Logic)
                    │               │               │
        ┌───────────┴──────┐        │       ┌───────┴────────────┐
        │                  │        │       │                    │
    ┌───▼────┐         ┌──▼─────┐  │   ┌───▼──┐      ┌────┐    ┌─▼────┐
    │ theme  │         │ style  │  │   │ utils│      │ app│    │ UI   │
    │ .css   │         │ .css   │  │   │ .js  │      │.js │    │.js   │
    └────────┘         └────────┘  │   └──────┘      └────┘    └──────┘
         (43 lines)     (660 lines)  │   (95 lines) (330 lines) (120 lines)
                                     │
                              ┌──────┘
                              │
                          ┌───▼──────┐
                          │ storage  │
                          │  .js     │
                          └──────────┘
                          (115 lines)
```

---

## Module Dependency Graph

```
┌──────────────┐
│ index.html   │  (DOM Structure)
└──────┬───────┘
       │
       ├─────────────────┬──────────────────┬──────────────────┐
       │                 │                  │                  │
       ▼                 ▼                  ▼                  ▼
   ┌────────┐       ┌──────────┐      ┌─────────┐        ┌──────────┐
   │theme.css│       │style.css │      │utils.js │        │storage.js│
   │Variables│       │Styling   │      │Helpers  │        │Persist   │
   └────────┘       └──────────┘      └─────────┘        └──────────┘
       │                 │                   │                 │
       └─────────────────┴──────────────┬────┴─────────────────┘
                                        │
                                   ┌────▼────┐
                                   │  ui.js  │
                                   │ Rendering│
                                   └────┬────┘
                                        │
                                   ┌────▼─────┐
                                   │ app.js    │
                                   │Orchestrate│
                                   └──────────┘
```

---

## Data Flow Architecture

### Adding a Task Flow

```
User Input
    ↓
┌─────────────────────────────────────┐
│  index.html (DOM Events)            │
│  <button id="addBtn">+</button>      │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│  app.js (TaskManager)               │
│  - addTask() method                 │
│  - Create task object               │
│  - Validate input                   │
└────────┬────────────────────────────┘
         │
         ├──────────────────┬──────────────────┐
         │                  │                  │
         ▼                  ▼                  ▼
    ┌────────┐         ┌────────┐        ┌────────┐
    │utils.js│         │storage │        │ ui.js  │
    │Escape  │         │.saveTa │        │Clear   │
    │HTML    │         │sks()   │        │inputs()│
    └────────┘         └────────┘        └────────┘
                           │
                           ▼
                    ┌──────────────┐
                    │localStorage  │
                    │   (Browser)  │
                    └──────────────┘

Final Result: DOM Updated + Data Persisted + User Feedback
```

---

## Module Communication Patterns

### 1. Function Calls (Synchronous)
```
app.js → utils.js
  getDateStatus(dueDate) → returns status
  sortTasks(tasks, order) → returns sorted array

app.js → ui.js
  renderTasks(list, empty, tasks, callback) → updates DOM

app.js → storage.js
  saveTasks(tasks) → persists to localStorage
```

### 2. Callbacks (Asynchronous)
```
app.js calls:
  restoreTasksFromFile(onSuccess, onError)
    ↓
User selects file
    ↓
storage.js calls:
  onSuccess(tasks, count)
    ↓
app.js updates state and renders
```

### 3. Event Listeners
```
index.html → app.js
  Click button → handleTaskAction()
  Type in input → addTask()
  Press Ctrl+N → handleKeyboardShortcuts()
```

---

## State Management

```
┌───────────────────────────────────────────────────┐
│          TaskManager Application State             │
│  (app.js - Single Source of Truth)                │
├───────────────────────────────────────────────────┤
│                                                   │
│  this.tasks = [                                  │
│    {                                             │
│      id: 1704067200000,                         │
│      text: "Buy groceries",                     │
│      completed: false,                          │
│      priority: "high",                          │
│      dueDate: "2024-01-25",                     │
│      dateAdded: "2024-01-01T...",              │
│      dateCompleted: null                        │
│    },                                           │
│    { ... more tasks ... }                       │
│  ]                                              │
│                                                   │
│  this.currentFilter = 'all'  (all|active|completed)
│  this.sortOrder = 'date-added'  (date|priority|due-date)
│                                                   │
└───────────────────────────────────────────────────┘
       ↓                   ↓                    ↓
    storage.js         ui.js              utils.js
    (Persists)         (Renders)           (Calculates)
```

---

## Component Interaction Matrix

| From → To | utils.js | storage.js | ui.js | app.js |
|-----------|----------|-----------|-------|--------|
| **utils.js** | - | ❌ | ❌ | ✅ |
| **storage.js** | ❌ | - | ❌ | ✅ |
| **ui.js** | ✅ | ❌ | - | ✅ |
| **app.js** | ✅ | ✅ | ✅ | - |

**Legend:**
- ✅ = Can call
- ❌ = Does not call (maintains loose coupling)

**Benefits:**
- No circular dependencies
- Easy to test modules independently
- Clear dependency direction (all toward app.js)
- app.js is orchestrator, not orchestrated

---

## Request-Response Cycle

### Example: Toggle Task as Complete

```
┌──────────────┐
│ User Clicks  │
│ Checkbox     │
└──────┬───────┘
       │
       ↓
    ┌─────────────────────────────┐
    │ index.html                  │
    │ <input type="checkbox"> ──┐ │
    │ dispatches 'change' event │ │
    └─────────────────┬──────────┘ │
                      │            │
                      └────────────┘
                          │
                          ▼
      ┌──────────────────────────────────────┐
      │ app.js                               │
      │ handleTaskAction('toggle', taskId)   │
      ├──────────────────────────────────────┤
      │ 1. toggleTask(id)                    │
      │    task.completed = !task.completed  │
      │ 2. saveTasks(this.tasks)             │
      │ 3. render()                          │
      └──────────┬───────────────────────────┘
                 │
        ┌────────┼────────┐
        │        │        │
        ▼        ▼        ▼
    ┌─────┐ ┌───────┐ ┌──────┐
    │ui.js│ │storage│ │app.js│
    │render│ │save  │ │state │
    │Tasks │ │to LS │ │update│
    └─────┘ └───────┘ └──────┘
        │        │        │
        └────────┼────────┘
                 │
                 ▼
    ┌──────────────────────┐
    │ index.html           │
    │ DOM Updated          │
    │ - Strikethrough text │
    │ - localStorage sync  │
    │ - Toast notification │
    └──────────────────────┘
```

---

## File Includes Order

```
index.html loads:
    ↓
┌─────────────────────────────────────────────────┐
│ CSS                                             │
├─────────────────────────────────────────────────┤
│ 1. css/theme.css      (CSS Variables)           │
│ 2. css/style.css      (Styling, uses vars)      │
└─────────────────────────────────────────────────┘
    ↓
┌─────────────────────────────────────────────────┐
│ JavaScript (in order, building up dependencies) │
├─────────────────────────────────────────────────┤
│ 1. js/utils.js        (Pure functions, no deps) │
│ 2. js/storage.js      (No JS deps)              │
│ 3. js/ui.js           (Uses utils.js)           │
│ 4. js/app.js          (Uses all modules)        │
│                       (Initializes on load)     │
└─────────────────────────────────────────────────┘
    ↓
All functions available globally
TaskManager initialized
Application ready
```

---

## Error Handling Flow

```
User Action
    ↓
   ┌──────────────────┐
   │ Try Operation    │
   └────────┬─────────┘
            │
    ┌───────┴────────┐
    │                │
    ▼                ▼
Success         Error
    │                │
    ▼                ▼
Return Data    Catch Error
    │                │
    ▼                ▼
Update UI        Handle Error
    │                │
    ├────────┬───────┤
    │        │       │
    ▼        ▼       ▼
  Toast   Console  Callback
 Message  Log      (onError)
    │      │        │
    ▼      ▼        ▼
   User gets feedback
```

---

## Storage Architecture

```
┌────────────────────────────────────────┐
│           Browser Storage               │
├────────────────────────────────────────┤
│                                         │
│ localStorage.getItem('tasks')           │
│   ↓                                     │
│ JSON: [{ id, text, completed... }]     │
│                                         │
│ localStorage.getItem('theme')           │
│   ↓                                     │
│ 'light' | 'dark'                        │
│                                         │
└────────────────────────────────────────┘
         ↑              ↑
         │              │
     ┌───┴──────────────┴──┐
     │   storage.js        │
     │   - saveTasks()     │
     │   - loadTasks()     │
     │   - saveTheme()     │
     │   - loadTheme()     │
     │   - backupTasks()   │
     │   - restoreTasks()  │
     └──────────┬──────────┘
                │
                ↑
            app.js
```

---

## Feature Map to Modules

| Feature | utils.js | storage.js | ui.js | app.js |
|---------|----------|-----------|-------|--------|
| Add task | - | - | - | ✅ |
| Delete task | - | - | - | ✅ |
| Edit task | - | - | - | ✅ |
| Toggle complete | - | - | - | ✅ |
| Filter tasks | - | - | - | ✅ |
| Sort tasks | ✅ | - | - | ✅ |
| Priority levels | ✅ | - | - | ✅ |
| Due dates | ✅ | - | - | ✅ |
| Drag & drop | - | - | - | ✅ |
| Dark mode | - | ✅ | ✅ | ✅ |
| localStorage save | - | ✅ | - | ✅ |
| localStorage load | - | ✅ | - | ✅ |
| Backup to file | - | ✅ | - | ✅ |
| Restore from file | - | ✅ | - | ✅ |
| Render tasks | ✅ | - | ✅ | ✅ |
| Toast notifications | - | - | ✅ | ✅ |
| Keyboard shortcuts | - | - | - | ✅ |

---

## Testing Strategy

```
┌──────────────────────────────────────────┐
│ Unit Testing (Test Each Module)          │
├──────────────────────────────────────────┤
│                                          │
│ utils.js:                                │
│  ✓ escapeHtml() prevents XSS             │
│  ✓ getDateStatus() calculates correctly  │
│  ✓ sortTasks() sorts by criteria         │
│  ✓ createTaskElement() renders HTML      │
│                                          │
│ storage.js:                              │
│  ✓ saveTasks() saves to localStorage    │
│  ✓ loadTasks() retrieves from storage   │
│  ✓ Theme persistence works               │
│  ✓ File backup/restore works             │
│                                          │
│ ui.js:                                   │
│  ✓ renderTasks() renders list            │
│  ✓ showToast() displays notifications    │
│  ✓ setTheme() applies theme              │
│                                          │
│ app.js:                                  │
│  ✓ CRUD operations work                  │
│  ✓ Event listeners attached              │
│  ✓ State management works                │
│                                          │
└──────────────────────────────────────────┘
         ↓
┌──────────────────────────────────────────┐
│ Integration Testing (Test Interactions)  │
├──────────────────────────────────────────┤
│                                          │
│ ✓ Add task workflow                      │
│ ✓ Edit task workflow                     │
│ ✓ Delete task workflow                   │
│ ✓ Filtering works with rendering         │
│ ✓ Sorting works with filtering           │
│ ✓ Persistence works end-to-end          │
│ ✓ Theme change updates all elements     │
│ ✓ Keyboard shortcuts trigger actions    │
│                                          │
└──────────────────────────────────────────┘
         ↓
┌──────────────────────────────────────────┐
│ UI Testing (Manual & E2E)                │
├──────────────────────────────────────────┤
│                                          │
│ ✓ Visual appearance correct              │
│ ✓ Responsive on mobile/tablet            │
│ ✓ Dark mode colors correct               │
│ ✓ Animations smooth                      │
│ ✓ All buttons clickable                  │
│ ✓ Keyboard navigation works              │
│                                          │
└──────────────────────────────────────────┘
```

---

## Performance Architecture

```
┌─────────────────────────────────────────┐
│ Optimization Strategies                 │
├─────────────────────────────────────────┤
│                                         │
│ Pure Functions (utils.js):              │
│  → No unnecessary side effects          │
│  → Cacheable results                    │
│  → Easy to optimize                     │
│                                         │
│ Minimal DOM Updates (ui.js):            │
│  → Render only when state changes       │
│  → Batch updates                        │
│                                         │
│ localStorage (storage.js):              │
│  → Instant data persistence             │
│  → No network latency                   │
│                                         │
│ CSS (theme.css + style.css):            │
│  → No layout recalculation              │
│  → Smooth CSS transitions               │
│  → Hardware accelerated                 │
│                                         │
│ JavaScript (app.js):                    │
│  → Single TaskManager instance          │
│  → No memory leaks                      │
│  → Efficient event delegation           │
│                                         │
└─────────────────────────────────────────┘
```

---

## Summary

This modular architecture provides:

✅ **Clear separation of concerns** - Each module has single responsibility  
✅ **Loose coupling** - Modules don't depend on each other  
✅ **High cohesion** - Related functionality grouped together  
✅ **Easy testing** - Independent modules are easy to test  
✅ **Maintainability** - Clear structure makes code easy to find and fix  
✅ **Scalability** - Easy to add features without modifying existing code  
✅ **Reusability** - Utility functions can be reused  
✅ **Professionalism** - Industry-standard structure  

The application follows SOLID principles and modern JavaScript best practices! 🚀
