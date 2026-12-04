(() => {
  const list = document.querySelector("#games");
  const template = document.querySelector("#game-template");

  function publishedUrl(value = "") {
    try {
      const url = new URL(value.trim());
      return url.protocol === "https:" ? url.href : "";
    } catch {
      return "";
    }
  }

  function addScreenshot(card, game) {
    const source = game.screenshot?.trim();
    if (!source) return;

    const media = card.querySelector(".media");
    const placeholder = media.querySelector(".placeholder");
    const image = document.createElement("img");
    image.alt = game.screenshotAlt || `${game.title}のゲーム画面`;
    image.loading = "lazy";
    image.decoding = "async";
    image.className = "screenshot-pending";
    image.setAttribute("aria-hidden", "true");
    image.addEventListener("load", () => {
      image.classList.remove("screenshot-pending");
      image.removeAttribute("aria-hidden");
      placeholder.hidden = true;
    }, { once: true });
    image.addEventListener("error", () => {
      placeholder.querySelector("span").textContent = "スクリーンショットを表示できません";
      image.remove();
    }, { once: true });
    media.append(image);
    image.src = source;
  }

  if (typeof GAMES === "undefined" || !Array.isArray(GAMES)) {
    list.textContent = "試遊版一覧を読み込めませんでした。";
    return;
  }

  list.replaceChildren();
  GAMES.forEach((game, index) => {
    const card = template.content.firstElementChild.cloneNode(true);
    const title = card.querySelector(".game-title");
    title.id = `game-title-${index + 1}`;
    title.textContent = game.title;
    card.setAttribute("aria-labelledby", title.id);
    card.dataset.theme = game.number;

    card.querySelector(".theme-number").textContent = `Theme ${game.number}`;
    card.querySelector(".theme").textContent = game.theme;
    card.querySelector(".concept").textContent = game.concept;
    card.querySelector(".environment").textContent = game.environment;
    if (game.reading) {
      const reading = card.querySelector(".reading");
      reading.textContent = game.reading;
      reading.hidden = false;
    }

    const access = card.querySelector(".game-access");
    const url = publishedUrl(game.playUrl);
    if (url) {
      const link = document.createElement("a");
      link.className = "play-link";
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "試遊する";
      link.setAttribute("aria-label", `${game.title}を試遊する（別タブで開きます）`);
      const note = document.createElement("span");
      note.className = "tab-note";
      note.textContent = "別タブで開きます";
      note.setAttribute("aria-hidden", "true");
      access.append(link, note);
    } else {
      const status = document.createElement("span");
      status.className = "status";
      status.textContent = "公開準備中";
      access.append(status);
    }

    addScreenshot(card, game);
    list.append(card);
  });
})();
