import { useState, useEffect } from "react";

// The hook now LOADS the todos from a mock endpoint (public/todos.json) instead
// of a hard-coded array, and owns the async lifecycle: loading -> ok / error.
// The add/toggle/delete actions below are unchanged from Lab 09 — your job is
// the load.
export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [status, setStatus] = useState("loading"); // "loading" | "ok" | "error"

  // AI-assisted - see AI-USAGE.md #1
  // Load the todos once, on mount ([]). fetch only rejects on a network failure,
  // so check res.ok ourselves to turn a 404/500 into an error too. The cleanup
  // aborts a request still in flight (unmount / StrictMode re-run), and the
  // resulting AbortError is ignored so it doesn't flip the status to "error".
  useEffect(() => {
    const controller = new AbortController();
    fetch("/todos.json", { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setTodos(data);
        setStatus("ok");
      })
      .catch((err) => {
        if (err.name !== "AbortError") setStatus("error");
      });
    return () => controller.abort();
  }, []);

  function addTodo(text) {
    const id = Math.max(0, ...todos.map((t) => t.id)) + 1;
    setTodos([...todos, { id, text, done: false }]);
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id));
  }

  return { todos, status, addTodo, toggleTodo, deleteTodo };
}
