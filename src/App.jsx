import React from "react";
import { useState } from "react";
import { supabase } from "./config/supabseClient";

function App() {
  const [todo, setTodo] = useState([]);
  const [title, setTitle] = useState("");

  const addTodo = async () => {
    if (!title.trim()) return;
    const { error } = await supabase.from("todo").insert([{ title }])
    if (error) console.error(error);
    else {
      setTitle("")
    }
  }

  return (
    <div>
      <h1>Todo List</h1>

      <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Add a new Todo" />
      <button onClick={() => addTodo()}>Add Todo</button>

      <h2>Incomplete Todo</h2>
      <div></div>
      <h2>Completed Todo</h2>


    </div>
  )
}
export default App;