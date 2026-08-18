const modal = document.getElementById("modal");
const modalContent = document.getElementById("modalContent");

const content = {

  s1: {
    title: "This one 😭",
    html: `
      <img
        src="assets/ghosts.jpg"
        alt="Ghosts screenshot"
        class="popup-image"
      >
      <p class="modal-text">
        pretty explanatory lahh
      </p>
    `
  },


  s2: {
    title: "You actually said this 🤭",
    html: `
      <img
        src="assets/flirt.jpg"
        alt="Flirty conversation"
        class="popup-image"
      >
      <p class="modal-text">
       proffesional dating advisor oda flirty skills hmphh
      </p>
    `
  },


  s3: {
    title: "The first hint 👀",
    html: `
      <img
        src="assets/first hint.jpg"
        alt="First hint screenshot"
        class="popup-image"
      >
      <p class="modal-text">
        this made me jump on my toes ongg 
      </p>
    `
  },


  s4: {
    title: "Our interests 🧐",
    html: `
      <img
        src="assets/interests.jpg"
        alt="Our interests screenshot"
        class="popup-image"
      >
      <p class="modal-text">
        This moment was so special to me, like nijamahh
      </p>
    `
  },


  s5: {
    title: "This was so us 😭",
    html: `
      <img
        src="assets/dragon.jpg"
        alt="Dragon screenshot"
        class="popup-image"
      >
      <p class="modal-text">
        Pretty much one of our first similar traits hehee
      </p>
    `
  },


  s6: {
    title: "This one ♡",
    html: `
      <img
        src="assets/childhood.jpg"
        alt="Childhood screenshot"
        class="popup-image"
      >
      <p class="modal-text">
        The very first childhood story you narrated 
      </p>
    `
  },


  s7: {
    title: "I'll never forget this ❤️",
    html: `
      <img
        src="assets/like.jpg"
        alt="Like screenshot"
        class="popup-image"
      >
      <p class="modal-text">
        first time you said that you liked me in insta
      </p>
    `
  },


  s8: {
    title: "And this one too 💗",
    html: `
      <img
        src="assets/love.jpg"
        alt="Love screenshot"
        class="popup-image"
      >
      <p class="modal-text">
        first time i heard you say that you love me via vms
      </p>
    `
  
},
  j1: { title: "Inside joke #1", html: `<p class="modal-text">Put the actual joke here.</p>` },
  j2: { title: "Inside joke #2", html: `<p class="modal-text">Put the actual joke here.</p>` },
  j3: { title: "That incident", html: `<p class="modal-text">Put the story here.</p>` },
  j4: { title: "Only you", html: `<p class="modal-text">Put something only she says/does here.</p>` },
  f1: { title: "For all the little things.", html: `<p class="modal-text"></p>` },
  f2: { title: "For every stupid conversation.", html: `<p class="modal-text"></p>` },
  f3: { title: "For falling in love.", html: `<p class="modal-text"></p>` },
  f4: { title: "For these three months.", html: `<p class="modal-text"></p>` },
  f5: { title: "For what's still coming.", html: `<p class="modal-text"></p>` },
  r1: { title: "I love how you...", html: `<p class="modal-text">...make random conversations feel special.</p>` },
  r2: { title: "I love how you...", html: `<p class="modal-text">...remember little things. Make this one specific to Gayatri.</p>` },
  r3: { title: "I love how you...", html: `<p class="modal-text">...can make me smile without trying.</p>` },
  r4: { title: "I love how you...", html: `<p class="modal-text">...are completely yourself around me.</p>` },
  r5: { title: "I love how you...", html: `<p class="modal-text">...became someone I can't imagine not having in my life.</p>` }
};

function openModal(key) {
  const item = content[key];
  if (!item) return;
  modalContent.innerHTML = `<div class="modal-title">${item.title}</div>${item.html}`;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
document.querySelectorAll("[data-modal]").forEach(el => {
  el.addEventListener("click", () => openModal(el.dataset.modal));
});
document.querySelector(".modal-close").addEventListener("click", closeModal);
document.querySelector(".modal-backdrop").addEventListener("click", closeModal);
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
