# AI Usage

## #1 - Fetching the todos in `useTodos`

**Tool / model:** GPT-6

**Prompt (verbatim):**

> look at the readme and impelkentn the task in this file

**Files:** `src/useTodos.js` and `README.md`

**Kept / changed / rejected:**

- **Kept:** the `AbortController` passed to `fetch` as `{ signal }`; the `res.ok` check that throws on a bad status; `setTodos(data)` + `setStatus("ok")` on success; `setStatus("error")` unless the error is an `AbortError`; the cleanup `() => controller.abort()`; the `[]` dependency array.
- **Changed:** split the one-line `.then`/`.catch` callbacks over several lines for readability.
- **Rejected:** nothing.

**Reflection:**

- The agent mostly copied the README's snippet, so it added little beyond typing it in.
- It left add/toggle/delete reading `todos` from the closure instead of using functional updates (`setTodos(prev => …)`), which could go stale if updates were batched.
