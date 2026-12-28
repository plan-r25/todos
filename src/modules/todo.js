export function nme() {
  return "Plan";  
}


export function showForm(btn, form) {
  btn.addEventListener("click", (e) => {
    form.classList.toggle("hidden");
  });
}