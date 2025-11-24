"use client";

import { useEffect, useState, FormEvent } from "react";
import TodoCard from "./component/todo-comp";

export interface TodoType {
  id: string;
  title: string;
  description: string;
  createdAt: number;
}

const Home = () => {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [data, setData] = useState<TodoType[]>([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("todo") || "[]");
    setData(saved);
  }, []);

  const addTodo = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!title.trim() && !description.trim()) return;

    const newTodo: TodoType = {
      id: crypto.randomUUID(),
      title,
      description,
      createdAt: Date.now(),
    };

    const updatedData = [...data, newTodo];
    setData(updatedData);
    localStorage.setItem("todo", JSON.stringify(updatedData));

    setTitle("");
    setDescription("");
  };

  const deleteTodo = (id: string) => {
    const updatedData = data.filter((todo) => todo.id !== id);
    setData(updatedData);
    localStorage.setItem("todo", JSON.stringify(updatedData));
  };

  const updateTodo = (id: string, newTitle: string, newDescription: string) => {
    const updatedData = data.map((todo) =>
      todo.id === id
        ? { ...todo, title: newTitle, description: newDescription }
        : todo
    );
    setData(updatedData);
    localStorage.setItem("todo", JSON.stringify(updatedData));
  };

  return (
    <div className="max-w-[700px] mx-auto p-5">
      <form onSubmit={addTodo} className="flex flex-col gap-5 mb-10">
        <div className="flex flex-col">
          <label htmlFor="title" className="font-semibold mb-1">
            Title
          </label>
          <input
            id="title"
            type="text"
            placeholder="Title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="outline-none border p-2 rounded"
          />
        </div>

        <div className="flex flex-col">
          <label htmlFor="desc" className="font-semibold mb-1">
            Description
          </label>
          <input
            id="desc"
            type="text"
            placeholder="Description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="outline-none border p-2 rounded"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 cursor-pointer"
        >
          Add
        </button>
      </form>
      <div>
        <h2 className="text-2xl font-bold mb-5">Todo List</h2>
        <div className="flex flex-col gap-5">
          {data.length === 0 && <p>No todos yet!</p>}
          {data.map((todo) => (
            <TodoCard
              key={todo.id}
              {...todo}
              deleteTodo={deleteTodo}
              updateTodo={updateTodo}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
