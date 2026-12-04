(() => {
  const list = document.querySelector("#games");
  const template = document.querySelector("#game-template");
  let activeVideo;

  function publishedUrl(value = "") {
    try {
      const url = new URL(value.trim());
      return url.protocol === "https:" ? url.href : "";
    } catch {
      return "";
    }
  }

  function addScreenshot(card, game, source = game.screenshot?.trim()) {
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

  function selectVideo(video) {
    if (activeVideo === video) return;
    const previousVideo = activeVideo;
    activeVideo = video;
    previousVideo?.pause();
  }

  function addGameMedia(card, game) {
    const source = game.video?.trim();
    if (!source) {
      addScreenshot(card, game);
      return;
    }

    const poster = game.videoPoster?.trim() || game.screenshot?.trim();
    const media = card.querySelector(".media");
    media.querySelector(".placeholder span").textContent = "プレイ動画";
    addScreenshot(card, game, poster);

    const start = document.createElement("button");
    start.type = "button";
    start.className = "video-start";
    start.textContent = "▶ 動画を再生";
    start.setAttribute("aria-label", `${game.title}のプレイ動画を再生`);

    const video = document.createElement("video");
    video.className = "game-video";
    video.hidden = true;
    video.preload = "none";
    video.playsInline = true;
    video.defaultMuted = true;
    video.muted = true;
    video.loop = true;
    video.controls = true;
    video.setAttribute("aria-label", `${game.title}のプレイ動画`);

    function showPlaybackError() {
      if (video.hidden) return;
      if (activeVideo === video) activeVideo = undefined;
      video.hidden = true;
      start.hidden = false;
      start.textContent = "動画の再生をやり直す";
      start.setAttribute("aria-label", `${game.title}のプレイ動画を再読み込みして再生`);
    }

    start.addEventListener("click", () => {
      selectVideo(video);
      start.hidden = true;
      video.hidden = false;
      if (poster) video.poster = poster;
      video.src = source;
      video.play().catch((error) => {
        if (error.name !== "AbortError") showPlaybackError();
      });
      video.focus();
    });
    video.addEventListener("play", () => {
      if (!video.paused) selectVideo(video);
    });
    video.addEventListener("error", showPlaybackError);

    media.append(video, start);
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

    addGameMedia(card, game);
    list.append(card);
  });
})();
