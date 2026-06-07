import React, { useState } from 'react'
import styles from '../styling/Todo.module.css';


const Todo = () => {
const [task,setTask]=useState('');
const [taskList,setTaskList]=useState([]);
const [EditIndex,setEditIndex]=useState(null);


const handleInput=(event)=>{
setTask(event.target.value)
}

const addTask=(e)=>{
if(task!==''){

if(EditIndex!==null){
setTaskList(prev=>prev.map((item,i)=>EditIndex===i ? task:item));
setEditIndex(null)

}
else{
setTaskList([...taskList,task])
}

}
else{
alert('can not Empty input field')
}
setTask('')
}



const EditTask=(i)=>{
 setEditIndex(i); 
 setTask(taskList[i])
}
 


const DeleteTask=(i)=>setTaskList(taskList.filter((task,index)=>index!==i)); 


  return (
    <>

<div className={styles.container}>
  <h1 className={styles.heading}>📝 Todo App</h1>

  <input
    type="text"
    placeholder="Enter Task"
    value={task}
    onChange={handleInput}
    className={styles.input}
  />

  <input
    type="button"
    value={EditIndex !== null ? "Update" : "Add"}
    onClick={addTask}
    className={styles.btn}
  />
</div>
      
      
  <div className={styles.taskContainer}>
  {taskList.map((task, i) => (
    <div key={i} className={styles.taskItem}>
      <span className={styles.taskText}>
        {task}
      </span>

      <div className={styles.actionBtns}>
        <button
          className={styles.editBtn}
          onClick={() => EditTask(i)}
        >
          ✏️
        </button>

        <button
          className={styles.deleteBtn}
          onClick={() => DeleteTask(i)}
        >
          ❌
        </button>
      </div>
    </div>
  ))}
</div>
    
    </>
  )
}

export default Todo;
