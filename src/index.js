import "./styles.css";
import { nme, showForm } from "./modules/todo.js";
import { header, sidebar, createForm, addBtn, todoCard }  from "./modules/dom.js";

const hero = document.querySelector(".intro-sec");
const content = document.querySelector(".content");

const btn = addBtn();
const form = createForm();

hero.appendChild(header());

content.append(sidebar(), btn, todoCard(form));
 
showForm(btn, form);