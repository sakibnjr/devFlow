import { useState } from "react";

export default function Todo() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  function addTodo(e) {
    e.preventDefault();
    if (input.trim() !== "") {
      setTodos([
        ...todos,
        {
          id: crypto.randomUUID(),
          text: input,
        },
      ]);
      setInput("");
    }
  }

  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }
  return (
    <section className="py-4 text-center ">
      <p className="bg-rose-50 text-rose-500 inline px-4 py-1 rounded-xl text-center">
        Manage your todo&apos;s here
      </p>

      <form className="text-left mt-10 px-10 flex gap-10" onSubmit={addTodo}>
        <input
          type="text"
          className="border-2 border-rose-100 rounded-md px-4 h-10 w-full focus:border-rose-500"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button className="bg-rose-500 text-white px-6 py-2 rounded-md">
          Add
        </button>
      </form>

      <div className="flex justify-between mx-10 mt-6 gap-2 border-t-2 pb-1 border-slate-200">
        <div className="flex items-center">
          <p>Sort by:</p>
          <select>
            <option value="">Completed</option>
            <option value="">Incomplete</option>
          </select>
        </div>

        <p>X task pending!</p>
      </div>

      <div>
        {todos &&
          todos.map((todo) => (
            <div className="flex flex-row items-center gap-2 px-10 mt-1">
              <input
                type="checkbox"
                className="border-2 border-rose-100 size-4"
              />
              <p>{todo.text}</p>
              <button
                className="bg-red-500 px-2 rounded-full py-1 text-white text-xs"
                onClick={() => deleteTodo(todo.id)}
              >
                &times;
              </button>
            </div>
          ))}
      </div>
    </section>
  );
}
