import React from "react";
import { useReducer, useState } from "react";

import Button from "./Button";
const initialState = [];
function reducer(state, action) {
  switch (action.type) {
    case "addTodo":
      return [
        ...state,
        { id: Date.now(), text: action.payload, completed: false },
      ];
    case "toggleTodo":
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    case "deleteTodo":
      return state.filter((todo) => todo.id !== action.payload);
    case "clearTodos":
      return state.filter((todo) => !todo.completed);
    default:
      return state;
  }
}
function Todolist() {
  const [todos, dispatch] = useReducer(reducer, initialState);
  const [text, setText] = useState("");
  const handleAdd = () => {
    if (text.trim() !== "") {
      dispatch({ type: "addTodo", payload: text });
      setText("");
    }
  };
  return (
 <div className="todo-bg min-h-screen flex justify-center items-center">
  <div className="flex flex-col w-[420px] bg-white/40 backdrop-blur-lg p-6 rounded-xl shadow-lg">
    <h1 className="text-center font-bold text-3xl mb-4 text-rose-800">
      ToDo List
    </h1>

    <div className="flex gap-2 mb-4">
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add To Do"
        className="flex-1 bg-rose-100 border border-rose-800 rounded-md p-3 focus:outline-none"
      />
      <Button
        onClick={handleAdd}
        className="p-3 bg-rose-800 text-white font-semibold rounded-md hover:bg-rose-700 transition"
      >
        add
      </Button>
    </div>

    <ul className="flex flex-col gap-3 max-h-[300px] overflow-y-auto pr-2">
      {todos.map((todo) => (
        <li
          key={todo.id}
          className={`
            p-3 flex items-center justify-between rounded-lg
            border transition duration-300
            ${
              todo.completed
                ? "border-green-500 bg-green-50 text-green-700"
                : "border-rose-200 bg-rose-50 text-rose-800"
            }
        `}
        >
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              className="accent-green-500 w-5 h-5"
              checked={todo.completed}
              onChange={() =>
                dispatch({ type: "toggleTodo", payload: todo.id })
              }
            />
            <p className={`${todo.completed ? "line-through opacity-60" : ""}`}>
              {todo.text}
            </p>
          </div>

          <Button
            onClick={() =>
              dispatch({ type: "deleteTodo", payload: todo.id })
            }
            className="px-3 py-1 bg-rose-800 text-white rounded-md hover:bg-red-600 transition"
          >
            delete
          </Button>
        </li>
      ))}
    </ul>

    <Button
      onClick={() => dispatch({ type: "clearTodos" })}
      className="mt-4 bg-red-600 text-white font-bold py-2 rounded-md hover:bg-red-700 transition"
    >
      delete completed
    </Button>
  </div>
</div>

  );
}

export default Todolist;
