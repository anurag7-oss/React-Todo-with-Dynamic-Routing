import React, { useState } from "react";
import { CiCircleRemove } from "react-icons/ci";
import { MdOutlineDone } from "react-icons/md";

const TodoList = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState([]); // yahan sare items aayenge

  const valueHandler = (event) => {
    setText(event.target.value);
  };

  // add todo
  const addTodo = () => {
    if (text.trim() === "") return; // empty add na ho
    if (todos.includes(text.trim())) {
      alert("Ye item already hai!");
      return;
    }
    setTodos([...todos, text]); // purane + naya
    setText("");
  };
  const removeItem = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className=" w-full h-screen flex mt-20 justify-center">
      <div className="flex flex-col gap-10">
        <div className="flex gap-5">
          <input
            value={text}
            onChange={valueHandler}
            className="border-1 rounded-md overflow-hidden outline-indigo-600 px-2 capitalize"
            type="text"
            placeholder="Enter your Text"
          />
          <button
            onClick={addTodo}
            className="px-3 py-1 rounded-xl  bg-green-300 font-semibold"
          >
            Add
          </button>
        </div>

        <div className="h-36 overflow-auto">
          {todos.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b py-1"
            >
              <li className="text-xl list-disc [--bullet:'👉'] marker:content-[var(--bullet)] capitalize text-blue-500">
                {item}
              </li>

              <CiCircleRemove
                onClick={() => removeItem(index)}
                className="mr-3 text-3xl text-red-500 cursor-pointer"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TodoList;
