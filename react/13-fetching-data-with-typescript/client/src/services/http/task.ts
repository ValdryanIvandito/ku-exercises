import { Host } from "./constants";

// GET => Retrieve all task

export const listTask = async () => {
  const url = `${Host}/api/todolist`;
  const res = await fetch(url);
  const json = await res.json();

  return json.data;
};

// POST => Create new task

// export const createTask = () => {

// }

// PATCH => Edited task by ID

// export const editedTask = () => {

// }

// DELETE => Deleted task by ID

// export const deleteTask = (id: number) => {
//   const url = `${Host}/api/todolist/${id}`;

//   fetch(url);
// };
