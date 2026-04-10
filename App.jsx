import './App.css'
import { Tabs } from 'antd';
import All from "./components/All.jsx"
import Active from './components/Active.jsx';
import Completed from './components/Completed.jsx';
import { useState } from 'react';
import { UserContext } from "./UserContext";

function App() {

  const [toDoList, setToDoList] = useState([]);
  return (
    <>
    <UserContext.Provider value={{ toDoList, setToDoList }}>
     <h1>TO DO APP</h1>
     <Tabs
    defaultActiveKey="1"
    items={[
      {
        label: 'All',
        key: '1',
        children:<All/>,
      },
      {
        label: 'Active',
        key: '2',
        children:<Active/>,
     
      },
      {
        label: 'Completed',
        key: '3',
        children:<Completed/>,
      },
    ]}
  />
  </UserContext.Provider>

    </>
  )
}

export default App
