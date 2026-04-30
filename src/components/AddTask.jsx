

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../redux/taskSlice";
import { v4 as uuidv4 } from "uuid";

const AddTask = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text.trim()) return;

    dispatch(addTask({
      id: uuidv4(),
      description: text,
      isDone: false
    }));

    setText("");
  };

  return (
    <div className="flex gap-3 mb-6">
      <input
        className="flex-1 p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Add a new task..."
      />

      <button
        onClick={handleAdd}
        className="px-5 py-3 bg-purple-600 hover:bg-purple-700 rounded-xl text-white font-semibold transition transform hover:scale-105 active:scale-95"
      >
        Add
      </button>
    </div>
  );
};

export default AddTask;