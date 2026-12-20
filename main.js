
//création des constantes qui serviront a donné une action a notre bouton


const button = document.getElementById("toggle-dark-mode");
const button2 = document.getElementById("toggle-burger");
const burger = document.querySelector(".burger");


//vérification dans le local storage si le theme est en sombre ou en clair pour gardé le thème qu'il y avait avant le refresh de page

if (localStorage.getItem("theme") === "dark-mode") {
  document.body.classList.add("dark-mode");
  button.innerHTML = "Activer le light mode";
}

//action du bouton mode sombre mode clair
button.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    button.innerHTML = "Activer le light mode";
  } else {
    button.innerHTML = "Activer le dark mode";
  }
  //création de la constante lié au local storage, on lui attribue le theme actuelment appliqué
  const theme = document.body.classList.contains("dark-mode")
    ? "dark-mode"
    : "light-mode";
  localStorage.setItem("theme", theme);
});

// action du bouton burger menu
button2.addEventListener("click", function () {
  burger.classList.toggle("bar");
});
