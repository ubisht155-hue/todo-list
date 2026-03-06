const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const footer = document.getElementById("footer");
const count = document.getElementById("count");
const clearBtn = document.getElementById("clear-completed");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

function save() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function render() {
  list.innerHTML = "";

  todos.forEach((todo, i) => {
    const li = document.createElement("li");
    if (todo.done) li.classList.add("completed");

    li.innerHTML = `
      <input type="checkbox" ${todo.done ? "checked" : ""}>
      <span>${escapeHtml(todo.text)}</span>
      <button class="delete-btn">&times;</button>
    `;

    li.querySelector("input").addEventListener("change", () => toggle(i));
    li.querySelector(".delete-btn").addEventListener("click", () => remove(i));

    list.appendChild(li);
  });

  const remaining = todos.filter((t) => !t.done).length;
  footer.classList.toggle("hidden", todos.length === 0);
  count.textContent = `${remaining} item${remaining !== 1 ? "s" : ""} left`;
}

function add(text) {
  todos.push({ text, done: false });
  save();
  render();
}

function toggle(index) {
  todos[index].done = !todos[index].done;
  save();
  render();
}

function remove(index) {
  todos.splice(index, 1);
  save();
  render();
}

function clearCompleted() {
  todos = todos.filter((t) => !t.done);
  save();
  render();
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text) {
    add(text);
    input.value = "";
  }
});

clearBtn.addEventListener("click", clearCompleted);

render();
