+------------------------+
|      App Component     |
|------------------------|
| - tasks (state)        |
| - addTask()            |
| - updateTask()         |
| - deleteTask()         |
+-----------+------------+
            |
            v
+------------------------+
|    TaskList Component  |
|------------------------|
| props: tasks, onUpdate |
| maps each task to ---> |
|    TaskItem Component  |
+-----------+------------+
            |
            v
+------------------------+
|    TaskItem Component  |
|------------------------|
| props: task, onUpdate  |
| Local state: name,     |
| editing (boolean)      |
|------------------------|
| - Displays task name   |
| - Edit mode → input box|
| - Save/Cancel buttons  |
| - Toggle Urgent button |
+------------------------+
