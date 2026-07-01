import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { addTodo, deleteTodo, toggleTodo } from "../store/todoSlice"


export default function TodoApp() {
 const [text, setText] = useState("")
 
 const dispatch = useDispatch()
 
 const todos = useSelector((state) => state.todo.todos)

const handleAdd = () => {
    if(!text.trim()) return

    dispatch(
        addTodo({
            id: Date.now(),
            text,
            complete: false
        })
    )
    setText("")
}

    return (
        <div className="p-5">
        <h2>Todo App (Redux)</h2>
  
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add todo..."
          className="border p-2"
        />
  
        <button onClick={handleAdd} className="ml-2 bg-green-500 text-white px-3 py-1">
          Add
        </button>
  
        <ul className="mt-5">
          {todos.map((todo) => (
            <li key={todo.id} className="flex gap-3 items-center">
              <span
                style={{
                  textDecoration: todo.completed ? "line-through" : "none",
                }}
              >
                {todo.text}
              </span>
  
              <button
                onClick={() => dispatch(toggleTodo(todo.id))}
                className="bg-yellow-400 px-2"
              >
                Toggle
              </button>
  
              <button
                onClick={() => dispatch(deleteTodo(todo.id))}
                className="bg-red-500 text-white px-2"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
  )
}
