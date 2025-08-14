import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';

export default function todoList() {
    let [todo, setTodo] = useState([{ task: "Sample test", id: uuidv4(), isDone: false }]);
    let [arr, setArr] = useState("");

    let taskAdd = (event) => {
        setArr(event.target.value)
    }

    let deleteFromTodo = (id) => {
        setTodo((prevTodo) => prevTodo.filter((list) => list.id != id))
    }

    let updateInput = () => {
        setTodo([...todo, { task: arr, id: uuidv4(), isDone: false }]);
        setArr("");
    }

    let updateAll = () => {
        setTodo((prevTodo) => todo.map((list) => {
            return {
                ...list,
                task: list.task.toUpperCase()
            }
        }
        )
        )
    }

    let upperCase = (id) => {
        setTodo((prevTodo) => prevTodo.map((list) => {
            if (list.isDone == false) {
                return {
                    ...list,
                    task: list.task.toUpperCase()
                }
            }
            else {
                return list
            }
        }
        )
        )
    }

    let taskDone = (id) => {
        setTodo((prevTodo) =>
            prevTodo.map((list) => {
                if (list.id == id) {
                    return {
                        ...list,
                        isDone: true
                    }
                }
                else {
                    return list
                }
            }
            )
        )
    }

    let markAll=()=>
    {
        setTodo((prevTodo)=>
        prevTodo.map((list)=>
        {
            return {
                ...list,
                isDone:true
            }
        }))
    }

    return (
        <>
            <input type="text" placeholder="Enter task" value={arr} onChange={taskAdd} name="Enter task" />
            <button onClick={updateInput}>Add Task</button>
            <br></br><br></br>
            <h1>Todo List</h1>

            <hr />
            <ul>{
                todo.map((list) => <li key={list.id}>
                    <span style={list.isDone ? { textDecoration: 'line-through' } : {}}>{list.task} </span>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <button onClick={() => deleteFromTodo(list.id)}>Delete</button>
                    <button onClick={() => upperCase(list.id)}>Upper case</button>
                    <button onClick={() => taskDone(list.id)}>Done</button>

                </li>)
            }
                <button onClick={updateAll}>Update All</button>
                <button onClick={markAll}>Mark all as done</button>
            </ul>

        </>
    );
}