

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import Task from "./Task";
import { setFilter } from "../redux/taskSlice";

const ListTask = () => {
  const { tasks, filter } = useSelector(state => state.tasks);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter(task => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  const btnStyle = (type) =>
    `px-4 py-2 rounded-xl transition ${
      filter === type
        ? "bg-purple-600 text-white"
        : "bg-white/10 text-gray-300 hover:bg-white/20"
    }`;

  return (
    <div>
      <div className="flex gap-3 mb-6">
        <button onClick={() => dispatch(setFilter("all"))} className={btnStyle("all")}>All</button>
        <button onClick={() => dispatch(setFilter("done"))} className={btnStyle("done")}>Done</button>
        <button onClick={() => dispatch(setFilter("notDone"))} className={btnStyle("notDone")}>Not Done</button>
      </div>

      <div className="space-y-3">
        {filteredTasks.map(task => (
          <Task key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default ListTask;