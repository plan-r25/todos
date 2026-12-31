function createEl(tag, { className, text, ...attributes } = {}, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  for (const [name, value] of Object.entries(attributes)) {
    node.setAttribute(name, value);
  };
  node.append(...children.flat().filter(Boolean));
  return node;
}

export function header() {
  return createEl("div", { className: "hero"},
    createEl("h2", { className: "app_name", text: "TODOS"}),
    createEl("p", { className: "para", text: "improve 1% better, everyday."}),
  );
}

export function sidebar() {
  return createEl("aside", { className: "sidebar"},
    createEl("h1", { text: "sidebar" }),
    createEl("h3", { className: "project_name", text: "Project" }),
  );
}

export function addBtn() {
  return createEl("button", { className: "addBtn", text: "ADD" });
}

export function createForm() {
  const form = createEl("form", { className: "form hidden", method: "dialog" },
    createEl("label", { text: "Title:", for: "todo-title" }),
    createEl("input", { id: "todo-title", className: "textfield", type: "text", name: "title", placeholder: "Enter title", required: "" }),
    createEl("label", { text: "Description:", for: "todo-description" }),
    createEl("input", { id: "todo-description", className: "des", type: "text", name: "description", placeholder: "Enter description" }),
    createEl("label", { text: "Due date:", for: "todo-due-date" }),
    createEl("input", { id: "todo-due-date", type: "date", name: "dueDate" }),
    createEl("label", { text: "Priority:", for: "todo-priority" }),
    createEl("select", { id: "todo-priority", className: "p-options", name: "priority" },
      createEl("option", { text: "High", value: "high" }),
      createEl("option", { text: "Medium", value: "medium" }),
      createEl("option", { text: "Low", value: "low" })
    ),
    createEl("label", { text: "Notes:", for: "todo-notes" }),
    createEl("textarea", { id: "todo-notes", className: "notes", name: "notes", placeholder: "Notes" }),
    createEl("button", { className: "submit", type: "submit", text: "SUBMIT" })
  );

  const closeBtn = createEl("button", { type: "button", className: "closeBtn", text: "CLOSE" });

  return createEl("dialog", { className: "dialog_box" }, closeBtn, form);
}

function getFormValues(form) {
  return Object.fromEntries(new FormData(form));
}

const items = [];

function todoItem(todo) {
  return createEl("div", { className: "card" },
    createEl("h3", { className: "card-title", text: todo.title }),
    createEl("p", { className: "card-description", text: todo.description }),
    createEl("p", { className: "card-meta", text: `${todo.dueDate} ${todo.priority}` }),
    createEl("p", { className: "card-notes", text: todo.notes })
  );
}

function renderTodos(list) {
  list.replaceChildren(...items.map(todoItem));
}

export function todoCard(dialog) {
  const form = dialog.querySelector("form");
  const list = createEl("div", { className: "todo-list" });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    items.push(getFormValues(form));
    form.reset();
    dialog.close();
    renderTodos(list);
  });

  return createEl("div", { className: "cards" }, dialog, list);
}