# Advanced Task Manager

A fully-featured, modern task management application built with vanilla HTML, CSS, and JavaScript. Includes animations, dark mode, keyboard shortcuts, drag-and-drop, and data persistence.

## Features

### ✨ Core Features
- **Add Tasks** - Create new tasks with text, priority level, and due dates
- **Task Management** - Complete, edit, or delete tasks
- **Task Filtering** - View all, active, or completed tasks
- **Task Sorting** - Sort by date added, priority, or due date

### 💾 Data Persistence
- **Auto-save to localStorage** - Tasks are automatically saved to browser storage
- **Backup Tasks** - Export all tasks to a JSON file
- **Restore Tasks** - Import tasks from a previously backed-up JSON file
- **Clear Completed** - Remove all completed tasks at once

### ⌨️ Keyboard Shortcuts
| Shortcut | Action |
|----------|--------|
| `Ctrl+N` | Focus on new task input |
| `Enter` | Add task |
| `Ctrl+1` | Show all tasks |
| `Ctrl+2` | Show active tasks |
| `Ctrl+3` | Show completed tasks |
| `Ctrl+S` | Toggle sort order |
| `Ctrl+D` | Clear completed tasks |
| `Ctrl+B` | Backup tasks |
| `Ctrl+R` | Restore tasks from file |
| `Ctrl+Shift+T` | Toggle dark/light mode |
| `?` | Show keyboard shortcuts |
| `Esc` | Close modal |

### 🎨 UI Enhancements
- **Dark/Light Mode Toggle** - Switch between themes (preference saved)
- **Smooth Animations** - All transitions and movements are animated
- **Drag and Drop** - Reorder tasks by dragging and dropping
- **Priority Levels** - Low, Medium, High priority indicators
- **Due Dates** - Set due dates and see status (overdue, due today, etc.)
- **Responsive Design** - Works great on desktop and mobile devices
- **Toast Notifications** - Feedback for all actions

### 🎯 Priority Levels
- **High** - Red indicator (⬜ left border)
- **Medium** - Orange indicator (⬜ left border)
- **Low** - Green indicator (⬜ left border)

### 📅 Due Date Features
- Set optional due dates for tasks
- Visual indicators for:
  - Overdue tasks (shown in red)
  - Due today
  - Due tomorrow
  - Days remaining

## Usage

### Getting Started
1. Open `index.html` in your web browser
2. Enter a task in the input field
3. Optionally select priority and due date
4. Click "+" button or press `Enter` to add the task

### Managing Tasks
- **Check/Uncheck** - Click checkbox to mark complete
- **Edit** - Click ✏️ to edit task text
- **Delete** - Click 🗑️ to remove task
- **Reorder** - Drag and drop tasks to reorder them

### Filtering Tasks
- **All** - Shows all tasks (Ctrl+1)
- **Active** - Shows only incomplete tasks (Ctrl+2)
- **Completed** - Shows only completed tasks (Ctrl+3)

### Sorting Tasks
Click "Sort ↕" button to cycle through sort options:
1. Date Added (newest first)
2. Priority (high → medium → low)
3. Due Date (earliest first)

### Data Management
- **Backup** - Click 💾 Backup to download tasks as JSON (Ctrl+B)
- **Restore** - Click 📁 Restore to load tasks from a file (Ctrl+R)
- **Clear** - Click Clear to remove all completed tasks (Ctrl+D)

### Theme
Click the 🌙/☀️ button in the header to toggle dark/light mode. Your preference is saved automatically.

## File Structure
```
Task Manager/
├── index.html          # HTML structure and markup
├── css/
│   ├── theme.css       # CSS variables for light/dark themes
│   └── style.css       # All styling and animations
├── js/
│   ├── app.js          # Main TaskManager class and initialization
│   ├── storage.js      # localStorage and file I/O operations
│   ├── ui.js           # DOM manipulation and rendering functions
│   └── utils.js        # Utility and helper functions
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## Module Architecture

The application uses a modular structure with clear separation of concerns:

### `js/app.js` - TaskManager Class
- Main application class that orchestrates all functionality
- Handles event listeners and keyboard shortcuts
- Manages task CRUD operations (Create, Read, Update, Delete)
- Controls filtering, sorting, and rendering
- Coordinates with other modules for storage and UI updates

### `js/storage.js` - Data Persistence
- `saveTasks(tasks)` - Save tasks to localStorage
- `loadTasks()` - Load tasks from localStorage
- `saveTheme(theme)` - Save theme preference
- `loadTheme()` - Load theme preference (defaults to 'light')
- `backupTasksToFile(tasks)` - Export tasks to JSON file
- `restoreTasksFromFile(onSuccess, onError)` - Import tasks from JSON file

### `js/ui.js` - UI Rendering & DOM
- `renderTasks(tasksList, emptyState, filteredTasks, onTaskActions)` - Render task list to DOM
- `createTaskElement(task)` - Generate HTML for a single task
- `showToast(toastElement, message, type)` - Display notifications
- `showShortcuts(modalElement)` - Show shortcuts modal
- `hideShortcuts(modalElement)` - Hide shortcuts modal
- `updateFilterButtons(filterBtns, currentFilter)` - Update filter UI state
- `setTheme(theme, themeToggle)` - Apply theme to DOM
- `updateThemeIcon(theme, themeToggle)` - Update theme toggle button icon
- `clearInputs(taskInput, dueDate, prioritySelect)` - Reset input fields

### `js/utils.js` - Helper Functions
- `escapeHtml(text)` - Sanitize strings for XSS prevention
- `getDateStatus(dueDate)` - Calculate due date status (overdue, due today, etc.)
- `sortTasks(tasksToSort, sortOrder)` - Sort tasks by multiple criteria
- `createTaskElement(task)` - Generate task HTML (also in ui.js for rendering)

### `css/theme.css` - Theme Variables
- Contains CSS custom properties for colors, shadows, and transitions
- Supports light mode (default) and dark mode (data-theme="dark")
- Easily customizable color schemes

### `css/style.css` - Styling & Animations
- All layout, typography, and component styling
- Animations for transitions, drag-and-drop, and notifications
- Responsive design for mobile and desktop
- References CSS variables from theme.css### Browser Storage
- Tasks are stored in `localStorage` under key `tasks`
- Theme preference is stored under key `theme`
- Data persists across browser sessions

### Browser Compatibility
- Works in all modern browsers (Chrome, Firefox, Safari, Edge)
- Requires JavaScript enabled
- No external dependencies - pure vanilla JS, HTML, CSS

### Local Storage Limits
- Typical browsers allow 5-10MB of localStorage
- Your task data (JSON format) is very lightweight
- Thousands of tasks can be stored without issues

## Tips & Tricks

1. **Quick Task Creation** - Press `Ctrl+N` to quickly focus the input field
2. **Batch Operations** - Use filters to see specific tasks, then perform actions
3. **Priority Organization** - Sort by priority to focus on what's important
4. **Regular Backups** - Export your tasks regularly for safety
5. **Dark Mode** - Use dark mode for comfortable late-night task management

## Data Format

When you backup tasks, the JSON file contains:
```json
{
  "tasks": [
    {
      "id": 1702400000000,
      "text": "Task description",
      "completed": false,
      "priority": "high",
      "dueDate": "2025-12-20",
      "dateAdded": "2025-12-12T10:00:00.000Z",
      "dateCompleted": null
    }
  ],
  "timestamp": "2025-12-12T10:00:00.000Z",
  "version": "1.0"
}
```

## Notes

- All data is stored locally in your browser - nothing is sent to any server
- Clearing browser data/cache will delete stored tasks
- Use the backup feature to keep important tasks safe
- The application works offline - no internet connection needed

Enjoy managing your tasks! 🚀
