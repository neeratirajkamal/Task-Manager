# Modular Architecture Guide

## 🏗️ Architecture Overview

The Task Manager uses a modular architecture with clear separation of concerns:

```
┌─────────────────────────────────────────────────────┐
│                   index.html (DOM)                  │
└─────────────────────────────────────────────────────┘
                          ▲
         ┌────────────────┼────────────────┐
         ▼                ▼                ▼
    ┌─────────┐     ┌──────────┐      ┌──────────┐
    │ theme.css │   │ style.css│      │ app.js   │
    │ Variables │   │ Styling  │      │TaskManager│
    └─────────┘     └──────────┘      └──────────┘
                                           │
              ┌────────────────────────────┼────────────────────────────┐
              ▼                            ▼                            ▼
        ┌──────────┐                ┌──────────────┐            ┌──────────┐
        │ utils.js │                │ storage.js   │            │  ui.js   │
        │ Helpers  │                │ Persistence  │            │   DOM    │
        └──────────┘                └──────────────┘            └──────────┘
```

## 📋 Module Responsibilities

### `js/utils.js`
**Purpose:** Pure utility functions and helpers

**Exports:**
- `escapeHtml(text)` - Sanitize strings for XSS prevention
- `getDateStatus(dueDate)` - Calculate task due date status
- `sortTasks(tasksToSort, sortOrder)` - Sort tasks by criteria
- `createTaskElement(task)` - Generate task HTML structure

**Usage:**
```javascript
const sanitized = escapeHtml(userInput);
const status = getDateStatus(task.dueDate);
const sorted = sortTasks(tasks, 'priority');
const html = createTaskElement(task);
```

**Characteristics:**
- ✅ Pure functions (no side effects)
- ✅ No external dependencies
- ✅ Highly testable
- ✅ Reusable across the app

---

### `js/storage.js`
**Purpose:** Data persistence operations (localStorage and file I/O)

**Exports:**
- `saveTasks(tasks)` - Save tasks to localStorage
- `loadTasks()` - Load tasks from localStorage
- `saveTheme(theme)` - Save theme preference
- `loadTheme()` - Load theme preference
- `backupTasksToFile(tasks)` - Export tasks to JSON
- `restoreTasksFromFile(onSuccess, onError)` - Import tasks from file

**Usage:**
```javascript
// Save tasks
saveTasks(taskArray);

// Load tasks
const tasks = loadTasks();

// Theme persistence
saveTheme('dark');
const theme = loadTheme();

// File operations with callbacks
backupTasksToFile(tasks);

restoreTasksFromFile(
    (tasks, count) => {
        console.log(`Restored ${count} tasks`);
    },
    (error) => {
        console.error(error);
    }
);
```

**Characteristics:**
- ✅ Handles all data I/O
- ✅ Uses callbacks for async operations
- ✅ Includes error handling
- ✅ Safe defaults (empty array if no data)

---

### `js/ui.js`
**Purpose:** DOM manipulation and UI rendering

**Exports:**
- `showToast(toastElement, message, type)` - Show toast notification
- `showShortcuts(modalElement)` - Display shortcuts modal
- `hideShortcuts(modalElement)` - Hide shortcuts modal
- `updateFilterButtons(filterBtns, currentFilter)` - Update filter button state
- `setTheme(theme, themeToggle)` - Apply theme to DOM
- `updateThemeIcon(theme, themeToggle)` - Update theme icon
- `renderTasks(tasksList, emptyState, filteredTasks, onTaskActions)` - Render task list
- `clearInputs(taskInput, dueDate, prioritySelect)` - Reset input fields

**Usage:**
```javascript
// Notifications
showToast(toastElement, 'Task added!', 'success');
showToast(toastElement, 'Error occurred', 'error');

// Modals
showShortcuts(shortcutsModal);
hideShortcuts(shortcutsModal);

// Filter buttons
updateFilterButtons(filterButtons, 'active');

// Theme
setTheme('dark', themeToggle);
updateThemeIcon('dark', themeToggle);

// Rendering
renderTasks(tasksList, emptyState, tasks, (action, taskId, event) => {
    switch(action) {
        case 'toggle': // User checked a task
        case 'delete': // User deleted a task
        case 'edit': // User edited a task
        // ... etc
    }
});

// Form reset
clearInputs(input, dateInput, prioritySelect);
```

**Characteristics:**
- ✅ Pure DOM manipulation
- ✅ Accepts DOM elements as parameters
- ✅ Uses callbacks for event handling
- ✅ No tight coupling to TaskManager

---

### `js/app.js`
**Purpose:** Main application orchestration

**Exports:**
- `TaskManager` class - Main application controller

**Responsibilities:**
1. **Initialization** - Set up DOM references, load data, attach listeners
2. **State Management** - Maintain tasks array and filter/sort state
3. **CRUD Operations** - Add, read, update, delete tasks
4. **Event Handling** - User interactions and keyboard shortcuts
5. **Coordination** - Use utility, storage, and UI modules

**Usage:**
```javascript
// Automatically initialized on DOMContentLoaded
// No manual instantiation needed

// Event flow:
User Input → Event Listener → TaskManager Method → 
  Storage Module (if needed) → UI Module → Re-render
```

**Key Methods:**
- `addTask()` - Create new task
- `deleteTask(id)` - Remove task
- `toggleTask(id)` - Mark complete/incomplete
- `editTask(id)` - Modify task text
- `getFilteredTasks()` - Get filtered and sorted tasks
- `toggleSort()` - Change sort order
- `clearCompleted()` - Remove all completed tasks
- `backupTasks()` - Export to file
- `restoreTasks()` - Import from file
- `toggleTheme()` - Switch light/dark mode
- `render()` - Update DOM with current state

**Characteristics:**
- ✅ Orchestrates all other modules
- ✅ Maintains application state
- ✅ Handles all user interactions
- ✅ Coordinates between modules

---

### `css/theme.css`
**Purpose:** Theme configuration and CSS variables

**Variables:**
```css
/* Light theme (default) */
--primary-color: #3498db;
--bg-color: #ffffff;
--text-color: #2c3e50;
--border-color: #ecf0f1;
/* ... and more */

/* Dark theme (data-theme="dark") */
/* Overrides for dark mode */
```

**Usage:**
```css
.element {
    color: var(--text-color);
    background: var(--bg-color);
    border: 1px solid var(--border-color);
}
```

---

### `css/style.css`
**Purpose:** All styling and animations

**Contains:**
- Global styles and resets
- Layout (flexbox, grid)
- Typography
- Component styles
- Animations and transitions
- Media queries
- Responsive design

---

## 🔄 Data Flow Example

### Adding a Task

```
User Types in Input → Press Enter
    ↓
app.js: addTask() called
    ↓
app.js: Create task object
    ↓
storage.js: saveTasks() 
    ↓ (persists to localStorage)
app.js: render() called
    ↓
ui.js: renderTasks()
    ↓
DOM Updated with new task
    ↓
ui.js: showToast()
    ↓
User sees "Task added!" notification
```

### Toggling a Task as Complete

```
User Clicks Checkbox
    ↓
app.js: handleTaskAction('toggle', taskId)
    ↓
app.js: toggleTask(taskId)
    ↓
app.js: Update task.completed property
    ↓
storage.js: saveTasks()
    ↓ (persists to localStorage)
app.js: render()
    ↓
ui.js: renderTasks()
    ↓
DOM Updated - task shows strikethrough
    ↓
ui.js: showToast()
    ↓
User sees feedback
```

### Switching Theme

```
User Clicks Theme Button
    ↓
app.js: toggleTheme()
    ↓
app.js: setTheme(newTheme)
    ↓
ui.js: setTheme() - Sets data-theme attribute
    ↓
storage.js: saveTheme() - Persists preference
    ↓
CSS Variables Update (via data-theme selector)
    ↓
All Colors Change (dark ↔ light)
    ↓
Next time user visits, theme loads from storage
```

## 🧪 Testing Each Module

### Testing `utils.js`
```javascript
// Pure functions - easy to test
const result = escapeHtml('<script>alert("XSS")</script>');
console.assert(result.includes('<script>') === false);

const status = getDateStatus('2024-01-01');
console.assert(status === 'overdue' || status === 'due-today');
```

### Testing `storage.js`
```javascript
// Test localStorage integration
const tasks = [{ id: 1, text: 'Test' }];
saveTasks(tasks);
const loaded = loadTasks();
console.assert(loaded[0].text === 'Test');
```

### Testing `ui.js`
```javascript
// Test DOM manipulation
const list = document.getElementById('tasksList');
renderTasks(list, emptyState, tasks, () => {});
console.assert(list.children.length === tasks.length);
```

### Testing `app.js`
```javascript
// Integration testing
const app = new TaskManager();
app.addTask();
console.assert(app.tasks.length === 1);
```

## 📦 Adding New Features

### Example: Add Task Tags

1. **Update `js/utils.js`**
   - Add function to parse tags from text
   - Add function to filter tasks by tag

2. **Update Task Object Structure**
   - In `js/app.js`: Add `tags` property to task object

3. **Update `js/ui.js`**
   - Modify `createTaskElement()` to render tags
   - Add tag click handlers

4. **Update Storage**
   - `js/storage.js` automatically handles new properties

5. **Update `js/app.js`**
   - Add filter state for tags
   - Add UI controls for tag filtering

6. **Update `css/style.css`**
   - Style tag elements
   - Add animations for tag interactions

## 🔗 Module Communication

Modules communicate through:
1. **Function Parameters** - Pass data in
2. **Return Values** - Get data out
3. **Callbacks** - Handle async operations
4. **DOM Events** - Capture user interactions
5. **localStorage** - Persist data

**No Direct Module Coupling:**
- `app.js` calls `utils.js`, `storage.js`, and `ui.js`
- `utils.js`, `storage.js`, and `ui.js` don't call each other
- Each module has single responsibility
- Easy to test and maintain

## 📝 Best Practices

1. **Keep functions small** - One job per function
2. **Use clear names** - Function/variable names describe purpose
3. **Document with JSDoc** - Every function has documentation
4. **No side effects** - Pure functions when possible
5. **Use callbacks** - For async operations
6. **Single responsibility** - Each file has clear purpose
7. **DRY principle** - Don't repeat code
8. **Test independently** - Each module can be tested alone

## 🚀 Summary

The modular architecture provides:
- ✅ Clear separation of concerns
- ✅ Easy to understand and maintain
- ✅ Simple to test and debug
- ✅ Reusable components
- ✅ Scalable for growth
- ✅ Professional code organization

Each module focuses on one thing and does it well. This makes the codebase easier to work with, maintain, and extend.
