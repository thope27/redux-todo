

import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { toggleTask, editTask } from "../redux/taskSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [editMode, setEditMode] = useState(false);
  const [text, setText] = useState(task.description);

  const handleEdit = () => {
    dispatch(editTask({ id: task.id, description: text }));
    setEditMode(false);
  };

  return (
    <div className="flex items-center justify-between p-4 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg transition transform hover:scale-[1.02] hover:shadow-purple-500/20">

      <div className="flex items-center gap-3 w-full">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => dispatch(toggleTask(task.id))}
          className="w-5 h-5 accent-purple-500 cursor-pointer"
        />

        {editMode ? (
          <input
            className="flex-1 bg-transparent border-b border-gray-400 text-white focus:outline-none"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        ) : (
          <span
            className={`flex-1 text-white ${
              task.isDone ? "line-through text-gray-400" : ""
            }`}
          >
            {task.description}
          </span>
        )}
      </div>

      {editMode ? (
        <button
          onClick={handleEdit}
          className="ml-3 text-green-400 hover:scale-110 transition"
        >
          Save
        </button>
      ) : (
        <button
          onClick={() => setEditMode(true)}
          className="ml-3 text-blue-400 hover:scale-110 transition"
        >
          Edit
        </button>
      )}
    </div>
  );
};

export default Task;