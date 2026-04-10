import React from "react";
import { Button } from "antd";
import { useState } from "react";
import { UserContext } from "../UserContext";
import { useContext } from "react";
const Active = () => {
  const { toDoList, setToDoList } = useContext(UserContext);
  const activeTasks = toDoList.filter(item => !item.completed);
  const [task, setTask] = useState();
  function addTasks() {
    setToDoList([...toDoList, { text: task, completed: false }]);
  }
  function handleChange(e) {
    setTask(e.target.value);
  }
function toggleTask(index) {
  setToDoList(prev =>
    prev.map((item, i) =>
      i === index
        ? { ...item, completed: !item.completed }
        : item
    )
  );
}
  return (
    <div>
      <div className="flex gap-6 justify-center items-center mb-4">
        <input
          type="text"
          name="value"
          placeholder="add details"
          value={task}
          onChange={handleChange}
          className="border-2 border-b-blue-800 rounded-full"
        />
        <Button type="primary" onClick={addTasks}>
          Add
        </Button>
      </div>
      <ol>
        {activeTasks.map((item, index) => (
          <li key={index} className="flex gap-5 justify-center items-center">
            <input
              type="checkbox"
              checked={item.completed}
              onChange={() => toggleTask(index)}
            />

            <span
              className={item.completed ? "line-through text-gray-400" : ""}
            >
              {item.text}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
};

export default Active;