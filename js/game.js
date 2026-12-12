window.Game = (() => {
  const normalize = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const shuffle = (items) => {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
    }
    return copy;
  };
  function start(root, levels, album, onRestart, startWithAlbum = false) {
    let complete = [];
    const orderedLevels = levels;
    const card = root.querySelector("[data-level-card]");
    const errorDialog = root.querySelector("[data-game-error-dialog]");
    const successDialog = root.querySelector("[data-game-success-dialog]");
    const photoDialog = root.querySelector("[data-photo-dialog]");
    const photoDialogImage = root.querySelector("[data-photo-dialog-image]");
    const photoDialogNote = root.querySelector("[data-photo-dialog-note]");
    let retryCurrentQuestion = () => {};
    root.querySelector("[data-game-retry]").addEventListener("click", () => {
      errorDialog.close();
      retryCurrentQuestion();
    });
    root.querySelector("[data-game-continue]").addEventListener("click", () => {
      successDialog.close();
      draw();
    });
    root.querySelector("[data-photo-dialog-close]").addEventListener("click", () => { photoDialog.hidden = true; });
    photoDialog.addEventListener("click", (event) => {
      if (event.target === photoDialog) photoDialog.hidden = true;
    });
    const renderAlbum = () => {
      const pageSize = 4;
      let page = 0;
      const showCover = () => {
        card.classList.add("album-card");
        card.innerHTML = `<div class="album-cover"><p>Una colección de momentos</p><h2>${album.title}</h2><button class="continue-button" type="button">Ver álbum</button></div>`;
        card.querySelector("button").addEventListener("click", showPage);
      };
      const showPage = () => {
        const start = page * pageSize;
        const photos = album.items.slice(start, start + pageSize);
        const albumItems = photos.map((item, index) => `<figure class="album-item ${item.className || ""}"><button class="album-item__open" type="button" data-album-index="${start + index}"><img src="${item.src}" alt="${item.alt}" /></button><figcaption>${item.caption}</figcaption></figure>`).join("");
        const isLastPage = start + pageSize >= album.items.length;
        const totalPages = Math.ceil(album.items.length / pageSize);
        card.innerHTML = `<h2>${album.title}</h2><div class="album">${albumItems}</div><nav class="album-pagination" aria-label="Páginas del álbum"><button class="continue-button album-pagination__previous" type="button" data-album-previous aria-label="Página anterior" title="Página anterior" ${page === 0 ? "disabled" : ""}>&lt;</button><p class="album-page-number">Página ${page + 1} de ${totalPages}</p><button class="continue-button album-pagination__next" type="button" data-album-next aria-label="${isLastPage ? "Leer mi carta" : "Siguiente página"}" title="${isLastPage ? "Leer mi carta" : "Siguiente página"}">&gt;</button></nav>`;
        card.querySelectorAll("[data-album-index]").forEach((button) => button.addEventListener("click", () => {
          const item = album.items[Number(button.dataset.albumIndex)];
          photoDialogImage.src = item.src;
          photoDialogImage.alt = item.alt;
          photoDialogNote.textContent = item.note || "[Escribe aquí una frase sobre este recuerdo.]";
          photoDialog.hidden = false;
        }));
        card.querySelector("[data-album-next]").addEventListener("click", () => {
          if (isLastPage) {
            complete = [];
            if (onRestart) onRestart(); else draw();
          } else {
            page += 1;
            showPage();
          }
        });
        const previousButton = card.querySelector("[data-album-previous]");
        previousButton.addEventListener("click", () => {
          if (page > 0) {
            page -= 1;
            showPage();
          }
        });
      };
      showCover();
    };
    const draw = () => {
      card.classList.remove("album-card");
      const level = orderedLevels.find(item => !complete.includes(item.id));
      if (!level) {
        renderAlbum();
        return;
      }
      const formMarkup = level.type === "choice"
        ? `<form class="level-form"><fieldset><legend class="sr-only">Elige una respuesta</legend><div class="date-options">${shuffle(level.options).map(option => `<label><input type="radio" name="level-answer" value="${option.value}" required />${option.label}</label>`).join("")}</div><button class="continue-button">Revisar mi respuesta</button></fieldset></form>`
        : level.type === "range"
          ? `<form class="love-range-form"><div class="love-range-form__value"><output data-range-value>1</output></div><input class="love-range" type="range" min="1" max="11" value="1" step="1" aria-label="Cuánto me amas" /><div class="love-range-form__scale"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span class="love-range-form__big-number">10 000</span></div><button class="continue-button">Revisar mi respuesta</button></form>`
        : `<form class="answer"><input aria-label="Tu respuesta" required autocomplete="off" placeholder="Tu respuesta" /><button>Revisar mi respuesta</button></form>`;
      card.innerHTML = `<h2>${level.title}</h2>${level.prompt ? `<p>${level.prompt}</p>` : ""}${formMarkup}`;
      const form = card.querySelector("form");
      const range = form.querySelector(".love-range");
      if (range) {
        const output = form.querySelector("[data-range-value]");
        range.addEventListener("input", () => {
          const value = range.value === "11" ? "10 000" : range.value;
          output.value = value;
          output.textContent = value;
        });
      }
      form.addEventListener("submit", event => {
        event.preventDefault(); const input = card.querySelector("input");
        const answer = level.type === "choice" ? card.querySelector("input:checked")?.value : level.type === "range" && input.value === "11" ? "10000" : input.value;
        if (answer && normalize(answer) === normalize(level.answer)) {
          complete = [...complete, level.id];
          successDialog.showModal();
        }
        else {
          retryCurrentQuestion = () => {
            form.reset();
            form.querySelector("input").focus();
          };
          errorDialog.showModal();
        }
      });
    };
    if (startWithAlbum) {
      renderAlbum();
    } else {
      draw();
    }
  }
  return { start };
})();
