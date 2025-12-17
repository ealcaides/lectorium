// espera a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", () => {

/* REFERENCIAS GENERALES */

// elementos de onboarding y app principal
const onboarding = document.getElementById("onboarding");
const app = document.getElementById("app");
const startBtn = document.getElementById("startBtn");
const themeToggle = document.getElementById("themeToggle");

// navegación y secciones
const navButtons = document.querySelectorAll(".nav button");
const sections = document.querySelectorAll("#app section");


/* BIBLIOTECA */

const bookList = document.getElementById("bookList");
const titleInput = document.getElementById("titleInput");
const authorInput = document.getElementById("authorInput");
const statusInput = document.getElementById("statusInput");
const addBookBtn = document.getElementById("addBookBtn");
const tabButtons = document.querySelectorAll(".tabs button");

/* PERFIL / ESTADÍSTICAS */

const totalBooksEl = document.getElementById("totalBooks");
const readBooksEl = document.getElementById("readBooks");
const readingBooksEl = document.getElementById("readingBooks");
const pendingBooksEl = document.getElementById("pendingBooks");

/* ESTADO DE LA APLICACIÓN */

let currentFilter = "Leyendo";
let books = JSON.parse(localStorage.getItem("books")) || [];

/* MODO OSCURO */

// carga el tema guardado en localStorage
if (themeToggle) {
if (localStorage.getItem("theme") === "dark") {
document.body.classList.add("dark");
themeToggle.textContent = "☀️";
}

// alterna entre modo claro y oscuro
themeToggle.addEventListener("click", () => {
document.body.classList.toggle("dark");
const dark = document.body.classList.contains("dark");
localStorage.setItem("theme", dark ? "dark" : "light");
themeToggle.textContent = dark ? "☀️" : "🌙";
});
}

/* LOGIN / INICIO */

// muestra la aplicación al iniciar sesión
startBtn.addEventListener("click", () => {
onboarding.style.display = "none";
app.style.display = "block";
showSection("home");
});

/* NAVEGACIÓN */

// cambia de sección según el botón pulsado
navButtons.forEach(btn => {
btn.addEventListener("click", () => {
showSection(btn.dataset.section);
});
});

// muestra una sección y oculta el resto
function showSection(id) {
sections.forEach(sec => sec.style.display = "none");
const active = document.getElementById(id);
if (active) active.style.display = "block";

if (id === "library") renderBooks();
if (id === "profile") updateStats();
}

/* AÑADIR LIBROS */

// añade un libro a la biblioteca
addBookBtn.addEventListener("click", () => {
const title = titleInput.value.trim();

const author = authorInput.value.trim();
const status = statusInput.value;

if (!title || !author) return;

books.push({ title, author, status });
localStorage.setItem("books", JSON.stringify(books));

currentFilter = status;
renderBooks();
updateStats();

titleInput.value = "";
authorInput.value = "";
});

/* FILTRO POR ESTADO */

// cambia el filtro de libros según la pestaña
tabButtons.forEach(btn => {
btn.addEventListener("click", () => {
currentFilter = btn.dataset.status;
renderBooks();
});
});

/* RENDER DE LIBROS */

// muestra los libros según el filtro activo
function renderBooks() {
bookList.innerHTML = "";
const filtered = books.filter(b => b.status === currentFilter);

if (filtered.length === 0) {
bookList.innerHTML = "<p>No hay libros en esta categoría 📚</p>";
return;
}

filtered.forEach(book => {
const div = document.createElement("div");
div.className = "book";
div.innerHTML = `
<h4>${book.title}</h4>
<p>${book.author}</p>
<small>${book.status}</small>
`;
bookList.appendChild(div);
});
}

/* ESTADÍSTICAS */

// actualiza los contadores del perfil
function updateStats() {
totalBooksEl.textContent = books.length;
readBooksEl.textContent = books.filter(b => b.status === "Leído").length;
readingBooksEl.textContent = books.filter(b => b.status === "Leyendo").length;
pendingBooksEl.textContent = books.filter(b => b.status === "Por leer").length;
}

// render inicial
renderBooks();
updateStats();

});
