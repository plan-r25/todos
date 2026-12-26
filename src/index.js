import { nme, des, dte } from "./modules/todo.js";

const today = dte();

console.log(nme());
console.log(des());
console.log(today.date);
console.log(today.time);

import "./styles.css";

const hero = document.querySelector(".intro-sec");
const content = document.querySelector(".content");

import { header, sidebar, addTodo }  from "./modules/dom.js";

hero.appendChild(header());
content.append(sidebar(), addTodo());
