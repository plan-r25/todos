
export function showForm(btn, form, closeBtn) {
  btn.addEventListener("click", (e) => {
    form.showModal();
  });
  closeBtn.addEventListener("click", () => {
    form.close();
  })
}