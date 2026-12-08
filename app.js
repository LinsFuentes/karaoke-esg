(() => {
  "use strict";
  const PAGE_SIZE = 60;
  const input = document.getElementById("searchInput");
  const results = document.getElementById("results");
  const count = document.getElementById("resultCount");
  const hint = document.getElementById("categoryHint");
  const empty = document.getElementById("emptyState");
  const more = document.getElementById("moreBtn");
  const clear = document.getElementById("clearBtn");
  const filters = [...document.querySelectorAll(".filter")];

  let songs = [];
  let filtered = [];
  let activeCategory = "Todas";
  let visibleCount = PAGE_SIZE;
  let timer = null;

  const normalize = value => String(value ?? "")
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("pt-BR").trim();

  function filterSongs() {
    const query = normalize(input.value);
    const terms = query.split(/\s+/).filter(Boolean);

    filtered = songs.filter(song => {
      if (activeCategory !== "Todas" && song.category !== activeCategory) return false;
      if (!terms.length) return true;
      return terms.every(term => song._search.includes(term));
    });

    visibleCount = PAGE_SIZE;
    render();
  }

  function makeCard(song) {
    const article = document.createElement("article");
    article.className = "song-card";

    const top = document.createElement("div");
    top.className = "song-top";
    const category = document.createElement("span");
    category.className = "song-category";
    category.textContent = song.category;
    const code = document.createElement("span");
    code.className = "song-code";
    code.textContent = song.code;
    top.append(category, code);

    const title = document.createElement("h2");
    title.className = "song-title";
    title.textContent = song.title || "Título não informado no catálogo original";

    const artist = document.createElement("div");
    artist.className = "song-artist";
    artist.textContent = song.artist;

    article.append(top, title, artist);
    if (song.att) {
      const att = document.createElement("div");
      att.className = "song-att";
      att.textContent = `ATT: ${song.att}`;
      article.append(att);
    }
    return article;
  }

  function render() {
    const fragment = document.createDocumentFragment();
    const shown = filtered.slice(0, visibleCount);
    for (const song of shown) fragment.append(makeCard(song));
    results.replaceChildren(fragment);

    count.textContent = `${filtered.length.toLocaleString("pt-BR")} ${filtered.length === 1 ? "música encontrada" : "músicas encontradas"}`;
    hint.textContent = input.value.trim()
      ? `Pesquisa: “${input.value.trim()}”`
      : activeCategory === "Todas" ? "Catálogo completo" : activeCategory;
    empty.hidden = filtered.length !== 0;
    more.hidden = visibleCount >= filtered.length;
    more.textContent = `Mostrar mais músicas (${Math.min(PAGE_SIZE, filtered.length - visibleCount)})`;
    clear.hidden = !input.value;
  }

  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(filterSongs, 100);
  });

  clear.addEventListener("click", () => {
    input.value = "";
    filterSongs();
    input.focus();
  });

  filters.forEach(button => button.addEventListener("click", () => {
    activeCategory = button.dataset.category;
    filters.forEach(item => item.classList.toggle("active", item === button));
    filterSongs();
  }));

  more.addEventListener("click", () => {
    visibleCount += PAGE_SIZE;
    render();
  });

  fetch("./songs.json")
    .then(response => {
      if (!response.ok) throw new Error("Não foi possível carregar songs.json");
      return response.json();
    })
    .then(data => {
      songs = data.map(song => ({ ...song, _search: normalize(`${song.artist} ${song.title} ${song.code} ${song.raw}`) }));
      filterSongs();
    })
    .catch(error => {
      count.textContent = "Erro ao carregar o catálogo";
      hint.textContent = "Verifique se o arquivo songs.json foi publicado junto com a página.";
      console.error(error);
    });
})();
