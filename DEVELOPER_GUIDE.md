# Developer Quick Reference

## 🚀 Quick Start

### Open the Application
```bash
# Simply open index.html in your browser
# No build process, no dependencies, no installation needed
```

### File Structure at a Glance
```
Task Manager/
├── index.html           # Main HTML file
├── css/
│   ├── theme.css        # Theme variables
│   └── style.css        # All styling
└── js/
    ├── utils.js         # Helper functions
    ├── storage.js       # Data persistence
    ├── ui.js            # DOM rendering
    └── app.js           # Main app
```

---

## 📚 Module API Reference

### `utils.js` - Utility Functions

#### `escapeHtml(text)`
Sanitizes strings to prevent XSS attacks.
```javascript
const safe = escapeHtml('<script>alert("XSS")</script>');
// Returns: '&lt;script&gt;alert(&quot;XSS&quot;)&lt;/script&gt;'
```

#### `getDateStatus(dueDate)`
Returns the status of a due date.
```javascript
const status = getDateStatus('2024-01-25');
// Returns: 'overdue' | 'due-today' | 'due-tomorrow' | 'due-in-X-days' | 'not-set'
```

#### `sortTasks(tasksToSort, sortOrder)`
Sorts tasks by multiple criteria.
```javascript
const sorted = sortTasks(tasks, 'priority');
// sortOrder options: 'date-added', 'priority', 'due-date'
```

#### `createTaskElement(task)`
Generates HTML for a task item.
```javascript
const html = createTaskElement(task);
// Returns: <li> element with task content
```

---

### `storage.js` - Data Persistence

#### `saveTasks(tasks)`
Saves tasks to localStorage.
```javascript
saveTasks([
  { id: 1, text: 'Task 1', completed: false, ... }
]);
// Saves to localStorage as JSON string
```

#### `loadTasks()`
Loads tasks from localStorage.
```javascript
const tasks = loadTasks();
// Returns: Array of task objects, or empty array if none
```

#### `saveTheme(theme)`
Saves theme preference.
```javascript
saveTheme('dark');  // or 'light'
```

#### `loadTheme()`
Loads theme preference.
```javascript
const theme = loadTheme();
// Returns: 'light' or 'dark' (defaults to 'light')
```

#### `backupTasksToFile(tasks)`
Exports tasks to a JSON file download.
```javascript
const count = backupTasksToFile(tasks);
// Returns: Number of tasks backed up
// Triggers browser download
```

#### `restoreTasksFromFile(onSuccess, onError)`
Imports tasks from a JSON file via file picker.
```javascript
restoreTasksFromFile(
  (tasks, count) => {
    console.log(`Restored ${count} tasks`);
  },
  (error) => {
    console.error(error);
  }
);
```

---

### `ui.js` - DOM Manipulation

#### `showToast(toastElement, message, type)`
Displays a toast notification.
```javascript
showToast(toastElement, 'Task added!', 'success');
// type: 'success' | 'error' | 'warning' | 'info'
```

#### `showShortcuts(modalElement)`
Shows the keyboard shortcuts modal.
```javascript
showShortcuts(shortcutsModal);
```

#### `hideShortcuts(modalElement)`
Hides the keyboard shortcuts modal.
```javascript
hideShortcuts(shortcutsModal);
```

#### `updateFilterButtons(filterBtns, currentFilter)`
Updates filter button active state.
```javascript
updateFilterButtons(document.querySelectorAll('.filter-btn'), 'active');
// currentFilter: 'all' | 'active' | 'completed'
```

#### `setTheme(theme, themeToggle)`
Applies theme to the DOM.
```javascript
setTheme('dark', themeToggle);
// Sets data-theme attribute on document element
```

#### `updateThemeIcon(theme, themeToggle)`
Updates the theme toggle button icon.
```javascript
updateThemeIcon('dark', themeToggle);
// Changes icon between 🌙 and ☀️
```

#### `renderTasks(tasksList, emptyState, filteredTasks, onTaskActions)`
Renders the task list to the DOM.
```javascript
renderTasks(
  document.getElementById('tasksList'),
  document.getElementById('emptyState'),
  tasks,
  (action, taskId, event) => {
    // Handle: 'toggle', 'delete', 'edit', 'dragstart', etc.
  }
);
```

#### `clearInputs(taskInput, dueDate, prioritySelect)`
Resets input fields to default values.
```javascript
clearInputs(
  document.getElementById('taskInput'),
  document.getElementById('dueDate'),
  document.getElementById('prioritySelect')
);
```

---

### `app.js` - TaskManager Class

#### Main Methods

##### `addTask()`
Creates a new task from input fields.
```javascript
// Automatically called when user clicks Add button or presses Enter
// Creates task with: text, priority, dueDate, timestamp
```

##### `deleteTask(id)`
Removes a task by ID.
```javascript
app.deleteTask(1704067200000);
```

##### `toggleTask(id)`
Marks a task as complete or incomplete.
```javascript
app.toggleTask(1704067200000);
```

##### `editTask(id)`
Opens prompt to edit task text.
```javascript
app.editTask(1704067200000);
```

##### `clearCompleted()`
Removes all completed tasks.
```javascript
app.clearCompleted();
// Asks for confirmation first
```

##### `toggleSort()`
Cycles through sort orders.
```javascript
app.toggleSort();
// Cycles: date-added → priority → due-date → date-added
```

##### `getFilteredTasks()`
Returns filtered and sorted tasks.
```javascript
const tasks = app.getFilteredTasks();
// Respects current filter and sort order
```

##### `backupTasks()`
Exports tasks to JSON file.
```javascript
app.backupTasks();
```

##### `restoreTasks()`
Imports tasks from JSON file.
```javascript
app.restoreTasks();
```

##### `toggleTheme()`
Switches between dark and light mode.
```javascript
app.toggleTheme();
// Saves preference to localStorage
```

##### `render()`
Updates the DOM with current state.
```javascript
app.render();
// Called automatically when state changes
```

---

## 🔧 Adding New Features

### Example: Add Task Priority Indicator Color

#### 1. Update `utils.js`
```javascript
// Add to utils.js
function getPriorityColor(priority) {
  const colors = {
    high: '#e74c3c',
    medium: '#f39c12',
    low: '#2ecc71'
  };
  return colors[priority] || '#95a5a6';
}
```

#### 2. Update `css/style.css`
```css
/* Add to style.css */
.task-item[data-priority="high"] {
  border-left: 4px solid #e74c3c;
}
.task-item[data-priority="medium"] {
  border-left: 4px solid #f39c12;
}
.task-item[data-priority="low"] {
  border-left: 4px solid #2ecc71;
}
```

#### 3. Update `ui.js` - `createTaskElement()`
```javascript
// Modify createTaskElement to use the priority color
const taskHtml = `
  <li class="task-item" data-id="${task.id}" data-priority="${task.priority}">
    <!-- rest of HTML -->
  </li>
`;
```

#### 4. Update `app.js` (if needed)
No changes needed - existing code already sets priority.

---

## 🐛 Debugging Tips

### 1. Check Browser Console
```javascript
// Open DevTools (F12) and check console for errors
// All functions have JSDoc comments for reference
```

### 2. Inspect localStorage
```javascript
// In browser console:
console.log(localStorage.getItem('tasks'));
console.log(localStorage.getItem('theme'));
```

### 3. Check Module Loading
```javascript
// In browser console:
console.log(typeof escapeHtml);      // Should be 'function'
console.log(typeof saveTasks);       // Should be 'function'
console.log(typeof renderTasks);     // Should be 'function'
console.log(window.TaskManager);     // Should be defined
```

### 4. Test a Function
```javascript
// Test escapeHtml
console.log(escapeHtml('<script>alert("test")</script>'));

// Test getDateStatus
console.log(getDateStatus('2024-01-01'));

// Test sortTasks
const tasks = [
  { id: 1, priority: 'low', dateAdded: '2024-01-01' },
  { id: 2, priority: 'high', dateAdded: '2024-01-02' }
];
console.log(sortTasks(tasks, 'priority'));
```

---

## 🧪 Testing a Module

### Unit Test: utils.js

```javascript
// Test escapeHtml
function testEscapeHtml() {
  const input = '<script>alert("XSS")</script>';
  const output = escapeHtml(input);
  console.assert(
    !output.includes('<script>'),
    'escapeHtml should escape script tags'
  );
  console.log('✓ escapeHtml test passed');
}

// Test getDateStatus
function testGetDateStatus() {
  const today = new Date().toISOString().split('T')[0];
  const status = getDateStatus(today);
  console.assert(
    status === 'due-today',
    'getDateStatus should return due-today for today'
  );
  console.log('✓ getDateStatus test passed');
}

// Run tests
testEscapeHtml();
testGetDateStatus();
```

---

## 📊 Performance Tips

1. **Minimize DOM Updates** - renderTasks is called only when needed
2. **Use Efficient Selectors** - IDs are faster than class selectors
3. **Debounce Input** - Already handled with form validation
4. **Cache Frequently Used Selectors** - Already done in TaskManager
5. **Use CSS Variables** - Theme changes are instant with CSS vars

---

## 🎯 Common Tasks

### Adding a Button
```html
<!-- In index.html -->
<button id="myButton" class="btn" title="My Button">Click Me</button>
```

```javascript
// In app.js constructor
this.myButton = document.getElementById('myButton');
this.myButton.addEventListener('click', () => this.myMethod());
```

### Adding an Input
```html
<!-- In index.html -->
<input type="text" id="myInput" placeholder="Enter something">
```

```javascript
// In app.js
this.myInput = document.getElementById('myInput');
const value = this.myInput.value;
this.myInput.value = '';  // Clear
```

### Styling a Component
```css
/* In css/style.css */
.my-component {
  color: var(--text-color);
  background: var(--bg-color);
  border: 1px solid var(--border-color);
  padding: 10px;
  border-radius: 4px;
}
```

### Adding a Toast Notification
```javascript
showToast(this.toast, 'Your message here', 'success');
// type: 'success' | 'error' | 'warning' | 'info'
```

---

## 📖 Where to Find Things

| Need to find... | Location |
|-----------------|----------|
| Task HTML structure | `ui.js: createTaskElement()` |
| Theme colors | `css/theme.css` |
| Styling | `css/style.css` |
| Keyboard shortcuts | `app.js: handleKeyboardShortcuts()` |
| CRUD operations | `app.js: addTask(), deleteTask(), etc.` |
| Data persistence | `storage.js` |
| DOM utilities | `ui.js` |
| Helper functions | `utils.js` |

---

## 🔗 Useful Resources

### CSS Variables Used
- `--primary-color` - Main brand color
- `--bg-color` - Background color
- `--text-color` - Text color
- `--border-color` - Border color
- `--success-color` - Success state
- `--error-color` - Error state
- See `css/theme.css` for complete list

### JavaScript Patterns Used
- **Module Pattern** - Files as separate modules
- **Class Pattern** - TaskManager as a class
- **Callback Pattern** - For async operations
- **Event Delegation** - Efficient event handling
- **Pub/Sub** - Via callbacks in renderTasks

### Browser APIs Used
- **localStorage** - Persistent storage
- **File API** - Backup/restore
- **Drag & Drop API** - Task reordering
- **DOM APIs** - Element manipulation
- **Event APIs** - User interaction

---

## ✨ Summary

**For Developers:**
- Modular structure makes code easy to navigate
- Each file has single responsibility
- Pure functions are easy to test
- Clear separation of concerns
- Well-documented with JSDoc
- Ready for unit testing
- Ready for further development

**Get Started:**
1. Open `index.html` in browser
2. Read `MODULAR_ARCHITECTURE.md` for details
3. Explore `js/` folder to understand modules
4. Refer to this guide when adding features

**Happy Coding!** 🚀
