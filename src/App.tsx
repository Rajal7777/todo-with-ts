import React, { ChangeEvent, FC, useState } from "react";
import "./App.css";
import { ITask } from "./Interfaces";
import TodoTask from "./Components/TodoTask";

const App: FC = () => {
  const [task, setTask] = useState<string>("");
  const [deadline, setDeadline] = useState<number>(0);
  const [todo, setTodo] = useState<ITask[]>([]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    if (event.target.name === "task") {
      setTask(event.target.value);
    } else {
      //converting string --> number for type safe
      setDeadline(Number(event.target.value));
    }
  };

  const addTask = (): void => {
    const newTask = { taskName: task, deadline: deadline };
    setTodo([...todo, newTask]);
    setTask("");
    setDeadline(0);
  };
  console.log(todo);

  //Delete task
  //taskNameToDelete --> is the argument we get from TodoTask as task.taskName (parameter)
  const deleteTodo = (taskNameToDelete: string): void => {
    setTodo(
      todo.filter((task: ITask) => {
        return task.taskName !== taskNameToDelete;
      })
    );
  };

  return (
    <div className="App">
      <div className="header">
        <div className="container">
          <input
            type="text"
            placeholder="task.."
            name="task"
            value={task}
            onChange={handleChange}
          />
          <input
            type="number"
            placeholder="complete in days"
            value={deadline}
            onChange={handleChange}
            name="deadline"
          />
        </div>
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="todolist">
        {
          todo.map((task: ITask, key: number) => {
            return <TodoTask key={key} task={task} deleteTodo={deleteTodo} />;
          })
        }
      </div>
    </div>
  );
};

export default App;
