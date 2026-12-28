console.log(nme());

import "./styles.css";
import { nme, showForm } from "./modules/todo.js";
import { header, sidebar, createTodo, addBtn }  from "./modules/dom.js";

const hero = document.querySelector(".intro-sec");
const content = document.querySelector(".content");

const btn = addBtn();
const form = createTodo();

hero.appendChild(header());

content.append(sidebar(), form, btn);
 
showForm(btn, form);