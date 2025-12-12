// Task Manager Application
class TaskManager {
    constructor() {
        this.tasks = [];
        this.currentFilter = 'all';
        this.sortOrder = 'date-added'; // date-added, priority, due-date
        this.draggedTask = null;
        
        this.initializeElements();
        this.loadTasks();
        this.attachEventListeners();
        this.initializeTheme();
        this.render();
    }

    initializeElements() {
        this.taskInput = document.getElementById('taskInput');
        this.addBtn = document.getElementById('addBtn');
        this.tasksList = document.getElementById('tasksList');
        this.emptyState = document.getElementById('emptyState');
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.sortBtn = document.getElementById('sortBtn');
        this.backupBtn = document.getElementById('backupBtn');
        this.restoreBtn = document.getElementById('restoreBtn');
        this.clearBtn = document.getElementById('clearBtn');
        this.themeToggle = document.getElementById('themeToggle');
        this.prioritySelect = document.getElementById('prioritySelect');
        this.dueDate = document.getElementById('dueDate');
        this.shortcutsModal = document.getElementById('shortcutsModal');
        this.closeModal = document.getElementById('closeModal');
        this.toast = document.getElementById('toast');
    }

    attachEventListeners() {
        // Add task
        this.addBtn.addEventListener('click', () => this.addTask());
        this.taskInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addTask();
        });

        // Filters
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.render();
            });
        });

        // Sort
        this.sortBtn.addEventListener('click', () => this.toggleSort());

        // Data persistence
        this.backupBtn.addEventListener('click', () => this.backupTasks());
        this.restoreBtn.addEventListener('click', () => this.restoreTasks());
        this.clearBtn.addEventListener('click', () => this.clearCompleted());

        // Theme
        this.themeToggle.addEventListener('click', () => this.toggleTheme());

        // Shortcuts
        this.closeModal.addEventListener('click', () => this.hideShortcuts());
        this.shortcutsModal.addEventListener('click', (e) => {
            if (e.target === this.shortcutsModal) this.hideShortcuts();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboardShortcuts(e));
    }

    handleKeyboardShortcuts(e) {
        // Ctrl+N: New task
        if (e.ctrlKey && e.key === 'n') {
            e.preventDefault();
            this.taskInput.focus();
        }

        // Ctrl+1: All tasks
        if (e.ctrlKey && e.key === '1') {
            e.preventDefault();
            this.currentFilter = 'all';
            this.updateFilterButtons();
            this.render();
        }

        // Ctrl+2: Active tasks
        if (e.ctrlKey && e.key === '2') {
            e.preventDefault();
            this.currentFilter = 'active';
            this.updateFilterButtons();
            this.render();
        }

        // Ctrl+3: Completed tasks
        if (e.ctrlKey && e.key === '3') {
            e.preventDefault();
            this.currentFilter = 'completed';
            this.updateFilterButtons();
            this.render();
        }

        // Ctrl+S: Sort
        if (e.ctrlKey && e.key === 's') {
            e.preventDefault();
            this.toggleSort();
        }

        // Ctrl+D: Clear completed
        if (e.ctrlKey && e.key === 'd') {
            e.preventDefault();
            this.clearCompleted();
        }

        // Ctrl+B: Backup
        if (e.ctrlKey && e.key === 'b') {
            e.preventDefault();
            this.backupTasks();
        }

        // Ctrl+R: Restore
        if (e.ctrlKey && e.key === 'r') {
            e.preventDefault();
            this.restoreTasks();
        }

        // Ctrl+Shift+T: Theme toggle
        if (e.ctrlKey && e.shiftKey && e.key === 'T') {
            e.preventDefault();
            this.toggleTheme();
        }

        // ?: Show shortcuts
        if (e.key === '?') {
            e.preventDefault();
            this.showShortcuts();
        }

        // Esc: Close modal
        if (e.key === 'Escape') {
            this.hideShortcuts();
        }
    }

    updateFilterButtons() {
        this.filterBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === this.currentFilter);
        });
    }

    addTask() {
        const text = this.taskInput.value.trim();
        if (!text) {
            this.showToast('Please enter a task', 'warning');
            return;
        }

        const task = {
            id: Date.now(),
            text,
            completed: false,
            priority: this.prioritySelect.value,
            dueDate: this.dueDate.value,
            dateAdded: new Date().toISOString(),
            dateCompleted: null
        };

        this.tasks.push(task);
        this.taskInput.value = '';
        this.dueDate.value = '';
        this.prioritySelect.value = 'medium';
        this.taskInput.focus();
        
        this.saveTasks();
        this.render();
        this.showToast('Task added successfully!', 'success');
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.render();
        this.showToast('Task deleted', 'success');
    }

    toggleTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            task.dateCompleted = task.completed ? new Date().toISOString() : null;
            this.saveTasks();
            this.render();
        }
    }

    editTask(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            const newText = prompt('Edit task:', task.text);
            if (newText && newText.trim()) {
                task.text = newText.trim();
                this.saveTasks();
                this.render();
                this.showToast('Task updated', 'success');
            }
        }
    }

    getFilteredTasks() {
        let filtered = this.tasks;

        if (this.currentFilter === 'active') {
            filtered = filtered.filter(t => !t.completed);
        } else if (this.currentFilter === 'completed') {
            filtered = filtered.filter(t => t.completed);
        }

        return this.sortTasks(filtered);
    }

    sortTasks(tasksToSort) {
        const sorted = [...tasksToSort];

        switch (this.sortOrder) {
            case 'priority':
                const priorityOrder = { high: 0, medium: 1, low: 2 };
                sorted.sort((a, b) => {
                    if (a.completed === b.completed) {
                        return priorityOrder[a.priority] - priorityOrder[b.priority];
                    }
                    return a.completed ? 1 : -1;
                });
                break;

            case 'due-date':
                sorted.sort((a, b) => {
                    if (!a.dueDate && !b.dueDate) return 0;
                    if (!a.dueDate) return 1;
                    if (!b.dueDate) return -1;
                    return new Date(a.dueDate) - new Date(b.dueDate);
                });
                break;

            case 'date-added':
            default:
                sorted.sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));
        }

        return sorted;
    }

    toggleSort() {
        const sortOptions = ['date-added', 'priority', 'due-date'];
        const currentIndex = sortOptions.indexOf(this.sortOrder);
        this.sortOrder = sortOptions[(currentIndex + 1) % sortOptions.length];
        
        const sortLabels = {
            'date-added': 'Date Added',
            'priority': 'Priority',
            'due-date': 'Due Date'
        };

        this.showToast(`Sorted by: ${sortLabels[this.sortOrder]}`, 'success');
        this.render();
    }

    clearCompleted() {
        const completedCount = this.tasks.filter(t => t.completed).length;
        if (completedCount === 0) {
            this.showToast('No completed tasks to clear', 'warning');
            return;
        }

        if (confirm(`Clear ${completedCount} completed task(s)?`)) {
            this.tasks = this.tasks.filter(t => !t.completed);
            this.saveTasks();
            this.render();
            this.showToast(`Cleared ${completedCount} task(s)`, 'success');
        }
    }

    backupTasks() {
        const backup = {
            tasks: this.tasks,
            timestamp: new Date().toISOString(),
            version: '1.0'
        };

        const dataStr = JSON.stringify(backup, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `tasks-backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        URL.revokeObjectURL(url);

        this.showToast(`Backed up ${this.tasks.length} task(s)`, 'success');
    }

    restoreTasks() {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    try {
                        const backup = JSON.parse(event.target.result);
                        if (backup.tasks && Array.isArray(backup.tasks)) {
                            if (confirm(`Restore ${backup.tasks.length} task(s)? This will replace current tasks.`)) {
                                this.tasks = backup.tasks;
                                this.saveTasks();
                                this.render();
                                this.showToast(`Restored ${backup.tasks.length} task(s)`, 'success');
                            }
                        } else {
                            throw new Error('Invalid backup file format');
                        }
                    } catch (error) {
                        this.showToast('Error restoring backup: ' + error.message, 'error');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    loadTasks() {
        try {
            const stored = localStorage.getItem('tasks');
            this.tasks = stored ? JSON.parse(stored) : [];
        } catch (error) {
            console.error('Error loading tasks:', error);
            this.tasks = [];
        }
    }

    initializeTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        this.setTheme(savedTheme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        this.updateThemeIcon(theme);
    }

    updateThemeIcon(theme) {
        this.themeToggle.querySelector('.theme-icon').textContent = theme === 'light' ? '🌙' : '☀️';
    }

    showShortcuts() {
        this.shortcutsModal.classList.remove('hidden');
    }

    hideShortcuts() {
        this.shortcutsModal.classList.add('hidden');
    }

    showToast(message, type = 'info') {
        this.toast.textContent = message;
        this.toast.className = `toast ${type}`;
        this.toast.classList.remove('hidden');

        setTimeout(() => {
            this.toast.classList.add('hidden');
        }, 3000);
    }

    getDateStatus(dueDate) {
        if (!dueDate) return null;

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const due = new Date(dueDate);
        due.setHours(0, 0, 0, 0);

        const daysUntil = Math.floor((due - today) / (1000 * 60 * 60 * 24));

        if (daysUntil < 0) {
            return { label: `Overdue by ${Math.abs(daysUntil)} day(s)`, isOverdue: true };
        } else if (daysUntil === 0) {
            return { label: 'Due today', isOverdue: false };
        } else if (daysUntil === 1) {
            return { label: 'Due tomorrow', isOverdue: false };
        } else {
            return { label: `Due in ${daysUntil} days`, isOverdue: false };
        }
    }

    render() {
        const filtered = this.getFilteredTasks();

        if (filtered.length === 0) {
            this.tasksList.innerHTML = '';
            this.emptyState.style.display = 'flex';
            return;
        }

        this.emptyState.style.display = 'none';
        this.tasksList.innerHTML = filtered.map(task => this.createTaskElement(task)).join('');

        // Attach event listeners to task elements
        this.tasksList.querySelectorAll('.task-item').forEach(element => {
            const taskId = parseInt(element.dataset.id);

            // Checkbox
            element.querySelector('.task-checkbox').addEventListener('change', () => {
                this.toggleTask(taskId);
            });

            // Delete button
            element.querySelector('.task-btn.delete').addEventListener('click', () => {
                element.classList.add('deleting');
                setTimeout(() => this.deleteTask(taskId), 300);
            });

            // Edit button
            element.querySelector('.task-btn.edit').addEventListener('click', () => {
                this.editTask(taskId);
            });

            // Drag and drop
            element.addEventListener('dragstart', (e) => this.handleDragStart(e, taskId));
            element.addEventListener('dragend', (e) => this.handleDragEnd(e));
            element.addEventListener('dragover', (e) => this.handleDragOver(e));
            element.addEventListener('drop', (e) => this.handleDrop(e, taskId));
            element.addEventListener('dragleave', (e) => this.handleDragLeave(e));
        });
    }

    handleDragStart(e, taskId) {
        this.draggedTask = taskId;
        e.currentTarget.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
    }

    handleDragEnd(e) {
        e.currentTarget.classList.remove('dragging');
        document.querySelectorAll('.task-item').forEach(item => {
            item.classList.remove('drag-over');
        });
    }

    handleDragOver(e) {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
        if (this.draggedTask !== null) {
            e.currentTarget.classList.add('drag-over');
        }
    }

    handleDragLeave(e) {
        e.currentTarget.classList.remove('drag-over');
    }

    handleDrop(e, targetTaskId) {
        e.preventDefault();
        e.currentTarget.classList.remove('drag-over');

        if (this.draggedTask === null || this.draggedTask === targetTaskId) return;

        const draggedIndex = this.tasks.findIndex(t => t.id === this.draggedTask);
        const targetIndex = this.tasks.findIndex(t => t.id === targetTaskId);

        if (draggedIndex !== -1 && targetIndex !== -1) {
            [this.tasks[draggedIndex], this.tasks[targetIndex]] = 
            [this.tasks[targetIndex], this.tasks[draggedIndex]];
            this.saveTasks();
            this.render();
            this.showToast('Task reordered', 'success');
        }

        this.draggedTask = null;
    }

    createTaskElement(task) {
        const dateStatus = this.getDateStatus(task.dueDate);
        const isOverdue = dateStatus && dateStatus.isOverdue;

        return `
            <div class="task-item ${task.completed ? 'completed' : ''} ${task.priority}-priority" data-id="${task.id}">
                <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''}>
                <div class="task-content">
                    <div class="task-text">${this.escapeHtml(task.text)}</div>
                    <div class="task-meta">
                        ${task.priority ? `<span class="priority-badge ${task.priority}">${task.priority}</span>` : ''}
                        ${task.dueDate ? `
                            <div class="task-date ${isOverdue ? 'overdue' : ''}">
                                📅 ${dateStatus.label}
                            </div>
                        ` : ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="task-btn edit" title="Edit task">✏️</button>
                    <button class="task-btn delete" title="Delete task">🗑️</button>
                </div>
            </div>
        `;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new TaskManager();
});
