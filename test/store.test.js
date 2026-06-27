import assert from "node:assert/strict";
import test from "node:test";
import { getTodo, listTodos, updateTodo } from "../src/store.js";

test("lists todos without exposing mutable store records", () => {
  const [first] = listTodos();
  first.title = "mutated";
  assert.notEqual(getTodo(first.id).title, "mutated");
});

test("updates allowed fields", () => {
  const updated = updateTodo("1", { title: "Updated", completed: true });
  assert.equal(updated.title, "Updated");
  assert.equal(updated.completed, true);
});
