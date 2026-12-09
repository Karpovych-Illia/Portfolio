"use strict";

// ---------- Дані ----------
const education = [
  { title: "Технічний фаховий коледж ЛНТУ", text: "Студент 2 курсу, група 21-ІСТ" },
  { title: "Напрям", text: "Комп’ютерні системи та інформаційні технології" },
  { title: "Що вивчаю", text: "Програмування, веб-розробка, Git і GitHub" }
];
let skills = ["HTML", "CSS", "JavaScript", "Git", "Python", "Англійська мова"];

// ---------- Допоміжні ----------
const $ = (id) => document.getElementById(id);
const root = document.documentElement;

// ---------- Динамічне створення елементів ----------
function renderEducation() {
  education.forEach((item) => {
    const card = document.createElement("article");
    const h3 = document.createElement("h3");
    const p = document.createElement("p");
    h3.textContent = item.title;
    p.textContent = item.text;
    card.append(h3, p);
    $("education").appendChild(card);
  });
}

function addSkillChip(name, isNew = false) {
  const li = document.createElement("li");
  li.textContent = name;
  if (isNew) li.classList.add("new");
  // Події миші: наведення та вихід
  li.addEventListener("mouseover", () => {
    li.style.transform = "scale(1.12)";
    li.style.borderColor = getComputedStyle(root).getPropertyValue("--accent");
    $("hint").textContent = `Навичка: ${name}. Клік — видалити.`;
  });
  li.addEventListener("mouseout", () => {
    li.style.transform = "";
    li.style.borderColor = "";
    $("hint").textContent = "Наведіть курсор на навичку, щоб побачити підказку.";
  });
  // Клік: видалення елемента зі сторінки
  li.addEventListener("click", () => {
    skills = skills.filter((s) => s !== name);
    li.remove();
    updateCount();
    console.log(`Видалено навичку: ${name}`);
    console.table(skills);
  });
  $("skills").appendChild(li);
}

function updateCount() { $("count").textContent = skills.length; }

// ---------- Зміна стилів ----------
function setTheme(theme) {
  root.dataset.theme = theme;
  $("theme-btn").textContent = theme === "light" ? "Темна тема" : "Світла тема";
  console.log(`Тема змінена: ${theme}`);
  try { localStorage.setItem("theme", theme); }
  catch (e) { console.warn("localStorage недоступний:", e.message); }
}
$("theme-btn").addEventListener("click", () =>
  setTheme(root.dataset.theme === "light" ? "dark" : "light"));

document.querySelectorAll(".dot").forEach((dot) =>
  dot.addEventListener("click", () => {
    root.style.setProperty("--accent", dot.dataset.color);
    console.log("Акцентний колір:", dot.dataset.color);
  }));

function changeFont(delta) {
  const size = parseFloat(getComputedStyle(root).fontSize) + delta;
  if (size < 12 || size > 22) { console.warn("Розмір шрифту поза межами:", size); return; }
  root.style.fontSize = size + "px";
  console.log("Розмір шрифту:", size + "px");
}
$("font-plus").addEventListener("click", () => changeFont(1));
$("font-minus").addEventListener("click", () => changeFont(-1));

// ---------- Подія input: пошук навичок ----------
$("filter").addEventListener("input", (e) => {
  const q = e.target.value.trim().toLowerCase();
  document.querySelectorAll("#skills li").forEach((li) => {
    li.style.display = li.textContent.toLowerCase().includes(q) ? "" : "none";
  });
});
$("filter").addEventListener("keydown", (e) => {
  if (e.key === "Escape") { e.target.value = ""; e.target.dispatchEvent(new Event("input")); }
});

// ---------- Подія submit: додавання навички ----------
$("skill-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = $("skill-input");
  const name = input.value.trim();
  const msg = $("skill-msg");
  input.classList.remove("error");
  if (name === "") {
    input.classList.add("error");
    msg.textContent = "Введіть назву навички.";
    console.error("Помилка: порожня назва навички");
    return;
  }
  if (skills.some((s) => s.toLowerCase() === name.toLowerCase())) {
    input.classList.add("error");
    msg.textContent = `Навичка «${name}» уже є в списку.`;
    console.warn("Дублікат навички:", name);
    return;
  }
  skills.push(name);
  addSkillChip(name, true);
  updateCount();
  msg.textContent = `Додано: ${name}`;
  input.value = "";
  console.log(`Додано навичку: ${name}`);
  console.table(skills);
});

// ---------- Форма повідомлення ----------
$("msg-text").addEventListener("input", (e) => {
  $("counter").textContent = `${e.target.value.length} / 200`;
});
$("msg-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("msg-name").value.trim();
  const text = $("msg-text").value.trim();
  if (!name || text.length < 5) {
    [$("msg-name"), $("msg-text")].forEach((el) => el.classList.toggle("error", !el.value.trim()));
    console.error("Помилка валідації форми:", { name, textLength: text.length });
    return;
  }
  const li = document.createElement("li");
  li.textContent = `${name}: ${text}`;
  $("messages").prepend(li);
  $("msg-form").reset();
  $("counter").textContent = "0 / 200";
  console.log("Повідомлення додано:", { name, text });
});

// ---------- Подія scroll: індикатор прокрутки ----------
window.addEventListener("scroll", () => {
  const max = document.body.scrollHeight - window.innerHeight;
  $("progress").style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";
});

// ---------- Ініціалізація ----------
document.addEventListener("DOMContentLoaded", () => {
  renderEducation();
  skills.forEach((s) => addSkillChip(s));
  updateCount();
  try { setTheme(localStorage.getItem("theme") || "dark"); }
  catch (e) { console.warn("localStorage недоступний:", e.message); setTheme("dark"); }
  console.log("Сторінку завантажено. Навичок:", skills.length);
});
