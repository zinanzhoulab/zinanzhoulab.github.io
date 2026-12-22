document.addEventListener("DOMContentLoaded", () => {
  if (!window.HTMLDialogElement) return;

  document.querySelectorAll(".news-photos").forEach((gallery) => {
    const photos = gallery.querySelectorAll("a");
    const title = gallery.closest(".post-excerpt").querySelector("[data-gallery-title]");
    const viewer = gallery.querySelector("dialog");
    const counter = viewer.querySelector("[aria-live]");
    const image = new Image();
    viewer.prepend(image);
    let current = 0;

    const showPhoto = (index) => {
      current = (index + photos.length) % photos.length;
      const link = photos[current];
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      if (counter) counter.textContent = `${current + 1} / ${photos.length}`;
    };

    const bindTrigger = (link, index) => {
      link.setAttribute("aria-haspopup", "dialog");
      link.addEventListener("click", (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        showPhoto(index);
        viewer.showModal();
      });
    };
    if (title) bindTrigger(title, 0);
    photos.forEach(bindTrigger);

    viewer.querySelector(".photo-close").addEventListener("click", () => viewer.close());
    viewer.addEventListener("click", (event) => {
      if (event.target === viewer) viewer.close();
    });
    viewer.querySelectorAll("[data-step]").forEach((button) => {
      button.addEventListener("click", () => showPhoto(current + Number(button.dataset.step)));
    });
    viewer.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") showPhoto(current - 1);
      if (event.key === "ArrowRight") showPhoto(current + 1);
    });
  });
});
