import React from "react";
import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <div className=" bg-gradient from-black via-gray-900 to-purple-900 flex items-center justify-center">

      <div className="w-full max-w-xl p-6 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl">

        <h1 className="text-3xl font-bold text-white mb-6 text-center tracking-wide">
          ✨ Redux Todo App
        </h1>

        <AddTask />
        <ListTask />

      </div>
    </div>
  );
}

export default App;