const dialog = document.querySelector(".dialog");
const openButton = document.querySelector(".card__save-button");

openButton.addEventListener("click", () => {
  dialog.showModal();
});