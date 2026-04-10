import React from "react";
import { Button } from "antd";
import { UserContext } from "../UserContext";
import { useContext } from "react";
import { CloseSquareOutlined } from "@ant-design/icons";
const All = () => {
  const { toDoList, setToDoList } = useContext(UserContext);
  const completedTasks = toDoList.filter(item => item.completed);

function remove(index) {
  setToDoList(prev => prev.filter((_, i) => i !== index));
}
  function removeAll() {
  setToDoList([]);
}
 function toggleTask(index) {
   setToDoList(prev =>
     prev.map((item, i) =>
       i === index
         ? { ...item, completed: item.completed }
         : item
     )
   );
 }
  return (
    <div>
      
      <ol className="flex flex-col">
        {completedTasks.map((item, index) => (
          <li key={index} className="flex gap-25 justify-center items-center">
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
            <CloseSquareOutlined style={{ fontSize: "25px", color: "red" }} onClick={()=>remove(index)} />
          </li>
         
        ))}
      </ol>
       <Button type="primary" className="flex justify-end" onClick={removeAll}>Delete all</Button>
    </div>
  );
};

export default All;

