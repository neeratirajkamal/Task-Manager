# Quick Start Guide - Interactive Task Manager

## 🚀 Get Started in 60 Seconds

### Step 1: Open the Application
- Double-click `index.html` in the Task Manager folder
- The application opens in your default browser

### Step 2: Add Your First Task
1. Type a task in the input field: "Buy groceries"
2. Click the blue **+** button or press **Enter**
3. Task appears in the list!

### Step 3: Complete a Task
- Click the **checkbox** next to the task
- Task text gets a strikethrough
- Task still visible but marked as done

### Step 4: Delete a Task
- Click the **🗑️** button next to any task
- Task slides out and is removed
- Confirmation toast appears

### Step 5: Add Priority and Due Date
1. Type task: "Complete report"
2. Change Priority dropdown to **High**
3. Click Due Date field and select a date
4. Click **+** to add
5. Task shows with color-coded priority and date status

---

## 📋 Common Actions

### View Only Active Tasks
1. Click the **Active** button in filters
2. Shows only incomplete tasks

### View Only Completed Tasks
1. Click the **Completed** button in filters
2. Shows only finished tasks

### Reorder Tasks
1. Click and drag a task
2. Hover over another task
3. Drop to swap positions

### Edit a Task
1. Click the **✏️** button on a task
2. Enter new text in the popup
3. Click OK to save

### Sort by Priority
1. Click **Sort ↕** button repeatedly to cycle through:
   - Date Added (newest first)
   - Priority (High → Medium → Low)
   - Due Date (earliest first)

### Toggle Dark Mode
1. Click the **🌙** button in the header
2. Application switches to dark theme
3. Your preference is saved automatically

---

## ⌨️ Quick Keyboard Shortcuts

| Press | What It Does |
|-------|--------------|
| **Ctrl+N** | Focus on task input |
| **Enter** | Add task |
| **Ctrl+1** | Show all tasks |
| **Ctrl+2** | Show active tasks |
| **Ctrl+3** | Show completed tasks |
| **Ctrl+S** | Change sort order |
| **Ctrl+D** | Clear completed tasks |
| **Ctrl+B** | Backup tasks to file |
| **Ctrl+R** | Restore tasks from file |
| **Ctrl+Shift+T** | Toggle dark/light mode |
| **?** | Show keyboard shortcuts |
| **Esc** | Close any modal |

---

## 💾 Backup Your Tasks

### Create a Backup
1. Click the **💾 Backup** button
2. A JSON file downloads automatically
3. File named: `tasks-backup-YYYY-MM-DD.json`
4. Save it somewhere safe (Downloads folder, email, cloud, etc.)

### Restore from Backup
1. Click the **📁 Restore** button
2. Select your previously backed-up JSON file
3. Confirm you want to replace current tasks
4. All tasks restored!

---

## 🎨 Understanding the Interface

### Color Coding

**Priority Levels:**
- 🔴 **RED** = High Priority
- 🟠 **ORANGE** = Medium Priority  
- 🟢 **GREEN** = Low Priority

**Task Status:**
- ☑️ = Task completed
- ☐ = Task active (not done)

**Due Date Colors:**
- 🔴 **RED TEXT** = Overdue
- ⚫ **BLACK TEXT** = On time

### Icons Explained
- **+** = Add new task
- **✏️** = Edit task text
- **🗑️** = Delete task
- **🌙/☀️** = Toggle theme
- **💾** = Backup tasks
- **📁** = Restore tasks
- **↕** = Change sort order

---

## 🎯 Tips & Tricks

### Efficiency Tips
1. **Add tasks quickly:** Press `Ctrl+N`, type, press `Enter`
2. **Batch operations:** Use filters to see specific tasks, then act on them
3. **Focus on priorities:** Sort by priority to see important tasks first
4. **Check due dates:** Sort by due date to see what's urgent

### Best Practices
1. **Regular backups:** Export your tasks weekly
2. **Clear completed:** Remove finished tasks to reduce clutter
3. **Use priorities:** Mark important tasks as "High"
4. **Set due dates:** Give yourself deadlines to stay accountable
5. **Dark mode:** Use at night for comfortable viewing

### Mobile Tips
1. Stack appears vertical on small screens
2. All buttons remain full-width and tappable
3. Drag and drop works on touch devices
4. Shake phone to see more options (on some browsers)

---

## 🔧 Troubleshooting

### Tasks Not Saving?
- **Check:** Is JavaScript enabled?
- **Try:** Refresh the page
- **Check:** DevTools (F12) → Application → Storage → Local Storage
- **Fix:** Browser may have storage disabled for this site

### Lost Tasks?
- **If backed up:** Click 📁 Restore to load from your backup file
- **If not backed up:** Unfortunately lost (store in future!)
- **Lesson:** Use 💾 Backup weekly to stay safe

### Theme Not Saving?
- **Try:** Clear browser cache
- **Check:** localStorage not full
- **Fix:** Browser may have disabled storage

### Can't Drag Tasks?
- **Some phones:** May not support drag-and-drop
- **Try:** Delete and re-add in desired order
- **Or:** Use different browser
- **Alternative:** Edit text to modify task

---

## 📊 Sample Task Lists

### Getting Started (5 Tasks)
1. ☑ Learn the Task Manager
2. ☐ Add my first 10 tasks
3. ☐ Backup my tasks
4. ☐ Try dark mode
5. ☐ Use keyboard shortcuts

### Weekly Planning (15 Tasks)
1. ☐ Plan week (High, Due Mon)
2. ☐ Review goals (High, Due Mon)
3. ☐ Complete project report (High, Due Tue)
4. ☐ Send client email (Medium, Due Wed)
5. ☐ Code review (Medium, Due Thu)
6. ☐ Team meeting (Medium, Due Fri)
7. ☐ Buy groceries (Low, Due Sat)
8. ☐ Laundry (Low, Due Sun)
9. ☐ Read article (Low, Due Fri)
10. ☐ Exercise (High, Due Daily)
... (5 more tasks)

---

## 🎓 Learn More

### For Full Details
See **DOCUMENTATION.md** for:
- Complete feature list
- Technical implementation details
- Testing results
- Code architecture
- Browser compatibility

### For Quick Reference
See **README.md** for:
- Feature overview
- Keyboard shortcuts
- File format information
- Tips and tricks

### For Code
See:
- **index.html** - Structure
- **styles.css** - Styling and animations
- **app.js** - Application logic

---

## ❓ FAQ

**Q: Will my tasks work offline?**  
A: Yes! Tasks are stored locally in your browser.

**Q: Can I access tasks on another computer?**  
A: Use the Backup feature to export, then Restore on another computer.

**Q: Can I share tasks with others?**  
A: Export your task list (💾) and share the JSON file with others who can restore it.

**Q: How many tasks can I add?**  
A: Browser storage typically allows thousands of tasks (5-10MB).

**Q: Will clearing browser data delete tasks?**  
A: Yes! Always backup important tasks first.

**Q: What happens if I refresh the page?**  
A: Tasks are automatically reloaded from browser storage.

**Q: Can I use this on my phone?**  
A: Yes! It's fully responsive and mobile-friendly.

**Q: Are my tasks sent to a server?**  
A: No! Everything stays local on your device - no cloud, no tracking.

---

## 📱 Mobile Usage

### Responsive Design
- Application adapts to any screen size
- Buttons stack on small screens
- Text remains readable on phones
- All features work on mobile

### Touch Gestures
- **Tap:** Click buttons
- **Drag:** Reorder tasks (long press on some devices)
- **Tap twice:** Edit task text
- **Swipe:** May not work; use buttons instead

### Best Mobile Practices
1. Use portrait orientation for easiest view
2. Filter to reduce visible tasks
3. Use dark mode to save battery (OLED screens)
4. Backup regularly in case of app clearing

---

## 🎉 You're Ready!

You now know how to:
- ✅ Add tasks
- ✅ Complete tasks
- ✅ Delete tasks
- ✅ Edit tasks
- ✅ Filter tasks
- ✅ Sort tasks
- ✅ Backup and restore
- ✅ Use keyboard shortcuts
- ✅ Toggle dark mode

**Start managing your tasks now! 🚀**

---

**Need Help?** Open the keyboard shortcuts modal by pressing **?**
