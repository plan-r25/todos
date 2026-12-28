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
  return createEl("form", { className: "form hidden" },
    createEl("label", { text: "Title:"}),
    createEl("input", { className: "textfield", type: "text", name: "title", placeholder: "Enter Title" }),
    createEl("label", { text: "description:" }),
    createEl("input", { className: "des", placeholder: "enter descripiton"}),
    createEl("label", { text: "Due date:"}),
    createEl("input", { type: "date"}),
    createEl("label", { text: "Priority:" }),
    createEl("select", { className: "p-options" },
      createEl("option", { text: "High", value: "high"}),
      createEl("option", { text: "Medium", value: "medium"}),
      createEl("option", { text: "Low", vlaue: "low"}),
    ),
    createEl("label", { text: "Notes" }),
    createEl("input", {className: "notes", placeholder: "Notes"}),
    createEl("button", { className: "submit", type: "submit", text: "SUBMIT"})
  );
}

export function addBtn() {
  return createEl("button", { className: "addBtn", text: "ADD" });
}