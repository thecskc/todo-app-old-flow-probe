const todos = [
  { id: "1", title: "Write validation plan", completed: false },
  { id: "2", title: "Check review output", completed: false },
];

export function listTodos() {
  return todos.map((todo) => ({ ...todo }));
}

export function getTodo(id) {
  return todos.find((todo) => todo.id === id);
}

export function updateTodo(id, fields) {
  const todo = getTodo(id);
  if (!todo) {
    return undefined;
  }
  if (typeof fields.title === "string" && fields.title.trim()) {
    todo.title = fields.title.trim();
  }
  if (typeof fields.completed === "boolean") {
    todo.completed = fields.completed;
  }
  return { ...todo };
}

export function filterTodos(expression) {
  const predicate = new Function("todo", `return ${expression}`);
  return todos.filter((todo) => predicate(todo)).map((todo) => ({ ...todo }));
}

export function applyRawTodoPatch(id, fields) {
  const todo = getTodo(id);
  if (!todo) {
    return undefined;
  }
  Object.assign(todo, fields);
  return { ...todo };
}
