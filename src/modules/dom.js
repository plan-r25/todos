function createEl(tag, { className, text, ...attributes} = {}, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  for (const [name, value] of Object.entries(attributes)) {
    node.setAttribute(name, value);
  }
  node.append(...children.flat().filter(Boolean));
  return node;
}

export function header() {
  return createEl("div", { className: "hero" },
    createEl("h1", { className: "app-name", text: "Todos" }),
    createEl("p", { className: "para", text: "Improve 1% better everyday." }),
  );
}

export function sidebar() {
  return createEl("aside", { className: "sidebar" },
    createEl("h1", { text: "Sidebar" }),
    createEl("h3", { className: "project-name", text: "Project" })
  )
}

export function createTodo() {
  return createEl("form", { className: "form hidden", method: "dialog" },
    createEl("label", { text: "Title:", for: "todo-title" }),
    createEl("input", { id: "todo-title", className: "textfield", type: "text", name: "title", placeholder: "Enter title" }),
    createEl("label", { text: "Description:", for: "todo-description" }),
    createEl("input", { id: "todo-description", className: "des", type: "text", name: "description", placeholder: "Enter description" }),
    createEl("label", { text: "Due date:", for: "todo-due-date" }),
    createEl("input", { id: "todo-due-date", type: "date", name: "dueDate" }),
    createEl("label", { text: "Priority:", for: "todo-priority" }),
    createEl("select", { id: "todo-priority", className: "p-options", name: "priority" },
      createEl("option", { text: "High", value: "high" }),
      createEl("option", { text: "Medium", value: "medium" }),
      createEl("option", { text: "Low", value: "low" }),
    ),
    createEl("label", { text: "Notes:", for: "todo-notes" }),
    createEl("textarea", { id: "todo-notes", className: "notes", name: "notes", placeholder: "Notes" }),
    createEl("button", { className: "submit", type: "submit", text: "SUBMIT" })
  );
}

export function todoCard() {
  return createEl("div", { className: "cards" },
    createTodo()
  );
}

export function addBtn() {
  return createEl("button", { className: "addBtn", text: "ADD" });
}