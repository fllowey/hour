const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],menu=$('.menu'),c={"angle":38,"speed":1,"glow":"#813aff","power":1};
function toggle(on) {
  $("nav").classList.toggle("open", on);
  menu.setAttribute("aria-expanded", on);
}
menu.onclick = () => toggle(!$("nav").classList.contains("open"));
document.onclick = (e) => {
  if (!menu.contains(e.target)) toggle(false);
};
document.onkeydown = (e) => {
  if (e.key === "Escape" && $("nav.open")) {
    toggle(false);
    menu.focus();
  }
};
onscroll = () => $("header").classList.toggle("compact", scrollY > 45);
const dialog = $("dialog");
const form = dialog.querySelector("form");
const send = form.querySelector("button");
const done = dialog.querySelector(".result");
const result = done.querySelector("h3");
const note = done.querySelector("p");
const choices = form.elements.service;
const error = form.querySelector("output");
let timer;
$(".close").onclick = () => dialog.close();
dialog.onclose = () => {
  clearTimeout(timer);
  form.reset();
  error.textContent = "";
  send.disabled = false;
  send.textContent = "Отправить заявку";
  done.hidden = true;
  form.hidden = false;
};
for (const button of all("[data-call]")) {
  button.onclick = () => {
    choices.selectedIndex =
      button.dataset.call === "" ? 0 : Number(button.dataset.call) + 1;
    dialog.showModal();
    dialog.scrollTop = 0;
  };
}
form.onsubmit = (e) => {
  e.preventDefault();
  if (send.disabled) return;
  const phone = form.elements.phone;
  if (
    !/^[+\d ()-]+$/.test(phone.value) ||
    !/^\d{7,15}$/.test(phone.value.replace(/\D/g, ""))
  ) {
    error.textContent = "Проверьте номер телефона";
    phone.focus();
    return;
  }
  error.textContent = "";
  send.disabled = true;
  send.textContent = "Проверяем заявку…";
  timer = setTimeout(() => {
    if (!dialog.open) return;
    form.hidden = true;
    form.reset();
    done.hidden = false;
    dialog.scrollTop = 0;
    result.focus();
  }, 550);
};

const watch = new IntersectionObserver((entries) =>
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      watch.unobserve(e.target);
    }
  }),
);
all("article,h2,.work").forEach((e) => watch.observe(e));
if (
  
  !(navigator.deviceMemory < 2 && navigator.hardwareConcurrency <= 2)
)
  import("./scene.js?v=wrench3")
    .then((m) => {
      m.start($("#view"), c);
      $(".controls").hidden = false;
    })
    .catch(() => {});

const editable = 'input, textarea, select, [contenteditable="true"]';
const allowed = editable + ', a[href^="tel:"]';
document.addEventListener("copy", (event) => {
  if (event.target.closest(editable)) return;
  const selection = window.getSelection();
  const anchor = selection?.anchorNode;
  const link = (
    anchor instanceof Element ? anchor : anchor?.parentElement
  )?.closest('a[href^="tel:"]');
  if (link && link.contains(selection.focusNode)) return;
  event.preventDefault();
});
for (const type of ["contextmenu", "dragstart"]) {
  document.addEventListener(type, (event) => {
    if (!event.target.closest(allowed)) event.preventDefault();
  });
}
