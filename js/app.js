(() => {
  "use strict";

  const DATA = window.SELA_DATA;
  const main = document.getElementById("main-content");
  const footer = document.getElementById("site-footer");
  const searchOverlay = document.getElementById("search-overlay");
  const searchInput = document.getElementById("search-input");
  const mobileNav = document.getElementById("mobile-nav");
  const menuButton = document.querySelector("[data-menu-toggle]");
  const toast = document.getElementById("toast");
  let toastTimer;

  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);

  const getCategory = slug => DATA.categories.find(category => category.slug === slug);
  const getArticle = slug => DATA.articles.find(article => article.slug === slug);
  const categoryName = slug => getCategory(slug)?.name || "SELA";
  const isPublishedArticle = article => Boolean(
    article && (Array.isArray(article.content) ? article.content.length : String(article.content || "").trim())
  );
  const getArticleParagraphs = article => Array.isArray(article.content)
    ? article.content.map(item => String(item).trim()).filter(Boolean)
    : String(article.content || "").split(/\n\s*\n/).map(item => item.trim()).filter(Boolean);
  const articleMetaText = article => isPublishedArticle(article)
    ? [article.label || "Artikel", article.author || "Redaksi SELA"].filter(Boolean).join(" · ")
    : "Konsep konten · Belum dipublikasikan";
  const imageHTML = (src, alt, className = "") =>
    `<img class="${className}" src="${escapeHTML(src)}" alt="${escapeHTML(alt)}" loading="lazy" referrerpolicy="no-referrer">`;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  function articleCard(article, extraClass = "") {
    const published = isPublishedArticle(article);
    return `
      <article class="article-card ${extraClass}">
        <a class="article-image" href="#/artikel/${encodeURIComponent(article.slug)}" aria-label="Buka ${escapeHTML(article.title)}">
          ${imageHTML(article.image, published ? `Foto ilustrasi: ${article.title}` : `Foto ilustrasi untuk ide editorial: ${article.title}`)}
          ${published ? "" : `<span class="image-draft-mark">Ide editorial</span>`}
        </a>
        <div class="article-copy">
          <span class="category-label">${escapeHTML(categoryName(article.category))}</span>
          <h3><a href="#/artikel/${encodeURIComponent(article.slug)}">${escapeHTML(article.title)}</a></h3>
          <p>${escapeHTML(article.excerpt)}</p>
          <div class="draft-meta">${escapeHTML(articleMetaText(article))}</div>
        </div>
      </article>`;
  }

  function editorSideCard(article) {
    const published = isPublishedArticle(article);
    return `
      <article class="editor-side-card">
        <a class="article-image" href="#/artikel/${encodeURIComponent(article.slug)}">
          ${imageHTML(article.image, `Foto ilustrasi: ${article.title}`)}
        </a>
        <div>
          <span class="category-label">${escapeHTML(categoryName(article.category))}</span>
          <h3><a href="#/artikel/${encodeURIComponent(article.slug)}">${escapeHTML(article.title)}</a></h3>
          <p>${escapeHTML(article.excerpt)}</p>
          <div class="draft-meta">${escapeHTML(published ? (article.label || "Artikel SELA") : "Ide editorial")}</div>
        </div>
      </article>`;
  }

  function sectionHeading(title, description = "", link = "") {
    return `
      <div class="section-heading">
        <h2>${title}</h2>
        ${description ? `<p>${description}</p>` : ""}
        ${link ? `<a class="text-link" href="${link}">Lihat semua <span>↗</span></a>` : ""}
      </div>`;
  }

  function renderHome() {
    const featured = DATA.articles.find(article => article.slug === "awalnya-cuma-kuliah-di-jogja");
    const editorMain = DATA.articles.find(article => article.slug === "kenapa-banyak-orang-datang-ke-jogja");
    const editorSide = [
      DATA.articles.find(article => article.slug === "tempat-jogja-yang-mungkin-belum-kamu-tahu"),
      DATA.articles.find(article => article.slug === "hidup-anak-kos-di-jogja")
    ];
    const report = DATA.articles.find(article => article.reportBrief);
    const latest = DATA.articles.filter(article => !article.featured).slice(0, 6);

    main.innerHTML = `
      <section class="hero-section">
        <div class="container hero-grid">
          <div class="hero-copy">
            <span class="eyebrow">Media independen · Yogyakarta</span>
            <h1><span>Melihat</span><span>Jogja dari</span><span>sudut pandang</span><span>anak muda.</span></h1>
            <p class="hero-description">SELA mengangkat cerita, fenomena, budaya, dan kehidupan anak muda yang sering berada di sela keseharian.</p>
            <div class="hero-actions">
              <a class="button button-primary" href="#/kategori/cerita">Jelajahi cerita <span class="button-arrow">↗</span></a>
              <a class="button button-outline" href="#/tentang">Kenali SELA</a>
            </div>
            <div class="hero-note">Cerita anak muda Jogja</div>
          </div>
          <div class="hero-visual">
            <div class="hero-image-wrap">
              ${imageHTML("https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1500&q=90", "Foto ilustrasi anak muda berkumpul dalam suasana urban")}
              <span class="hero-image-tag">Cerita ada<br>di setiap sudut.</span>
              <span class="hero-image-index">SELA / 2026</span>
            </div>
            <div class="hero-grid-mark" aria-hidden="true"></div>
          </div>
        </div>
      </section>

      <section class="editors-section">
        <div class="container">
          ${sectionHeading("Pilihan redaksi", "Gagasan cerita yang dekat dengan kehidupan anak muda.")}
          <div class="editors-grid">
            <article class="article-card editor-feature">
              <a class="article-image" href="#/artikel/${editorMain.slug}">
                ${imageHTML(editorMain.image, `Foto ilustrasi: ${editorMain.title}`)}
                <span class="image-draft-mark">Ide editorial</span>
              </a>
              <div class="article-copy">
                <span class="category-label">${categoryName(editorMain.category)}</span>
                <h3><a href="#/artikel/${editorMain.slug}">${escapeHTML(editorMain.title)}</a></h3>
                <p>${escapeHTML(editorMain.excerpt)}</p>
                <div class="draft-meta">Konsep konten · Belum dipublikasikan</div>
              </div>
            </article>
            <div class="editor-side-list">${editorSide.map(editorSideCard).join("")}</div>
          </div>
        </div>
      </section>

      <section class="categories-section">
        <div class="container">
          ${sectionHeading("Temukan cerita di setiap sela.", "Empat cara SELA melihat dan menceritakan Yogyakarta.")}
          <div class="categories-grid">
            ${DATA.categories.map(category => `
              <a class="category-card" href="#/kategori/${category.slug}">
                <div class="category-image">${imageHTML(category.image, `Foto ilustrasi kategori ${category.name}`)}</div>
                <div class="category-card-content">
                  <span class="category-number">PILAR ${category.number}</span>
                  <h3>${escapeHTML(category.name.replace("SELA ", ""))}</h3>
                  <p>${escapeHTML(category.shortDescription)}</p>
                  <span class="category-explore">Jelajahi <span>↗</span></span>
                </div>
              </a>`).join("")}
          </div>
        </div>
      </section>

      <section class="latest-section">
        <div class="container">
          ${sectionHeading("Ruang cerita SELA", "Cerita, opini, dan gagasan editorial yang disiapkan untuk pembaca SELA.")}
          <div class="latest-grid">${latest.map(article => articleCard(article)).join("")}</div>
          <div class="latest-footer"><a class="button button-outline" href="#/kategori/cerita">Jelajahi semua kategori <span class="button-arrow">↗</span></a></div>
        </div>
      </section>

      <section class="report-section">
        <div class="container report-grid">
          <a class="report-image" href="#/artikel/${report.slug}">
            ${imageHTML(report.image, "Foto ilustrasi suasana jalan untuk konsep SELA Report")}
            <span class="report-stamp">SELA REPORT</span>
          </a>
          <div class="report-copy">
            <span class="eyebrow">In-depth reporting</span>
            <h2>Jogja menurut mereka yang menghidupi jalanan.</h2>
            <p>Di balik kota yang kita kenal, ada banyak orang yang terus menghidupkan aktivitasnya setiap hari. Kami mencoba melihat Jogja melalui cerita mereka.</p>
            <a class="button" href="#/artikel/${report.slug}">Jelajahi SELA Report <span class="button-arrow">↗</span></a>
          </div>
        </div>
      </section>

      <section class="instagram-section">
        <div class="container">
          <div class="instagram-panel">
            <div class="instagram-copy">
              <span class="eyebrow">Ikuti perjalanan SELA</span>
              <h2>Cerita tidak berhenti di website.</h2>
              <p>Ikuti SELA di Instagram untuk menemukan cerita, perspektif, dan fenomena menarik lainnya dari Jogja.</p>
            </div>
            <div class="instagram-action">
              <span class="instagram-icon" aria-hidden="true">◎</span>
              <button class="button button-primary" type="button" data-placeholder-link="instagram">Instagram SELA ↗</button>
            </div>
          </div>
        </div>
      </section>`;
    document.title = "SELA — Cerita Anak Muda Jogja";
  }

  function renderCategory(slug) {
    const category = getCategory(slug);
    if (!category) return renderNotFound();

    const articles = DATA.articles.filter(article => article.category === slug);
    const featured = articles[0];
    const remaining = articles.slice(1);
    const featuredPublished = isPublishedArticle(featured);

    main.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">Jelajahi pilar SELA / ${category.number}</span>
          <h1>${escapeHTML(category.name)}</h1>
          <p class="page-intro">${escapeHTML(category.description)}</p>
        </div>
      </section>
      <section class="page-content">
        <div class="container">
          ${featured ? `
            <div class="page-feature">
              <a class="page-feature-image" href="#/artikel/${featured.slug}">${imageHTML(featured.image, `Foto ilustrasi: ${featured.title}`)}</a>
              <div class="page-feature-copy">
                <span class="category-label">${escapeHTML(category.name)}</span>
                <h2><a href="#/artikel/${featured.slug}">${escapeHTML(featured.title)}</a></h2>
                <p>${escapeHTML(featured.excerpt)}</p>
                <div class="draft-meta">${escapeHTML(articleMetaText(featured))}</div>
                <p><a class="text-link" href="#/artikel/${featured.slug}">${featuredPublished ? "Baca artikel" : "Lihat konsep cerita"} <span>↗</span></a></p>
              </div>
            </div>` : ""}
          ${sectionHeading("Daftar cerita", `${articles.length} tulisan dan konsep dalam kategori ${category.shortName}.`)}
          <div class="page-article-grid">${remaining.map(article => articleCard(article)).join("")}</div>
          ${articles.length <= 1 ? `<div class="empty-state"><h2>Lebih banyak cerita segera hadir.</h2><p>Tim redaksi SELA sedang menyiapkan gagasan berikutnya.</p></div>` : ""}
        </div>
      </section>`;
    document.title = `${category.name} — SELA`;
  }

  function renderArticle(slug) {
    const article = getArticle(slug);
    if (!article) return renderNotFound();
    const category = getCategory(article.category);
    const related = DATA.articles.filter(item => item.category === article.category && item.slug !== slug).slice(0, 3);
    const published = isPublishedArticle(article);
    const paragraphs = getArticleParagraphs(article);
    const sources = Array.isArray(article.sourceNotes) ? article.sourceNotes.filter(Boolean) : [];

    let bodyHTML = "";
    if (published) {
      bodyHTML = `
        ${paragraphs.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join("")}
        ${sources.length ? `
          <aside class="article-sources">
            <h2>Sumber &amp; catatan</h2>
            <ul>${sources.map(note => `<li>${escapeHTML(note)}</li>`).join("")}</ul>
          </aside>` : ""}`;
    } else {
      const specialBrief = article.reportBrief
        ? `
          <h2>Rancangan liputan</h2>
          <p>Konsep liputan ini melihat Jogja dari sudut pandang orang-orang yang bekerja dan beraktivitas di jalanan, bukan dari sudut pandang wisatawan. Pendekatannya human interest: hangat, jujur, dan tidak memelas.</p>
          <h2>Rencana narasumber</h2>
          <ul><li>Pedagang</li><li>Driver ojek</li><li>Pekerja malam</li><li>Warga sekitar</li></ul>
          <h2>Pertanyaan kunci wawancara</h2>
          <ul>
            <li>Sudah berapa lama bekerja di sini? Apa yang membuat bertahan?</li>
            <li>Seperti apa hari Anda dari awal sampai selesai?</li>
            <li>Menurut Anda, Jogja itu kota yang seperti apa?</li>
          </ul>
          <h2>Arah visual dan audio</h2>
          <p>Gaya dokumenter natural, dengan close-up tangan saat bekerja, wajah narasumber ketika bercerita, dan wide shot suasana jalan. Gunakan ambience asli dan musik latar minimal.</p>`
        : `
          <h2>Arah pengembangan cerita</h2>
          <p>Konsep ini dapat dikembangkan melalui pengamatan, wawancara, dan dokumentasi yang relevan. Redaksi perlu memastikan setiap informasi, kutipan, dan pengalaman narasumber telah diverifikasi sebelum artikel dipublikasikan.</p>
          <h2>Catatan redaksi</h2>
          <p>Halaman ini menampilkan rancangan topik berdasarkan perencanaan konten SELA. Naskah jurnalistik, data lapangan, kutipan narasumber, dan dokumentasi asli belum dimasukkan.</p>`;

      bodyHTML = `
        <div class="draft-notice">
          <div aria-hidden="true">✳</div>
          <div><strong>Pratinjau ide editorial</strong><p>Ini adalah konsep konten, bukan artikel jurnalistik yang sudah diterbitkan. Isi dan fakta lapangan perlu dilengkapi oleh redaksi SELA.</p></div>
        </div>
        <p>${escapeHTML(article.excerpt)}</p>
        ${specialBrief}`;
    }

    main.innerHTML = `
      <article class="article-page">
        <div class="container">
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <a href="#/">Beranda</a><span>/</span>
            <a href="#/kategori/${article.category}">${escapeHTML(category.name)}</a><span>/</span>
            <span>${published ? escapeHTML(article.label || "Artikel") : "Konsep cerita"}</span>
          </nav>
          <header class="article-header">
            <span class="category-label">${escapeHTML(category.name)}</span>
            <h1>${escapeHTML(article.title)}</h1>
            <p class="article-excerpt">${escapeHTML(article.excerpt)}</p>
            <div class="article-byline">${
              published
                ? `<span>${escapeHTML(article.author || "Redaksi SELA")}</span><span>${escapeHTML(article.label || "Artikel")}</span>${article.date ? `<span>${escapeHTML(article.date)}</span>` : ""}`
                : `<span>SELA Editorial</span><span>Konsep editorial</span><span>Belum dipublikasikan</span>`
            }</div>
          </header>
          <figure class="article-cover">
            ${imageHTML(article.image, `Foto ilustrasi untuk ${article.title}`)}
          </figure>
          <figcaption class="image-caption">${escapeHTML(published ? (article.imageCaption || "Foto ilustrasi artikel SELA.") : "Foto ilustrasi. Gambar ini bukan dokumentasi hasil liputan SELA.")}</figcaption>
          <div class="article-body">
            ${bodyHTML}
            <div class="article-share">
              <span>${published ? "Bagikan artikel ini" : "Bagikan konsep ini"}</span>
              <button class="button button-outline" type="button" data-share-article="${escapeHTML(article.title)}">Salin judul ↗</button>
            </div>
          </div>
          ${related.length ? `
            <section class="related-section">
              ${sectionHeading("Cerita dalam kategori yang sama", "Jelajahi tulisan dan gagasan lainnya.")}
              <div class="page-article-grid">${related.map(item => articleCard(item)).join("")}</div>
            </section>` : ""}
        </div>
      </article>`;
    document.title = `${article.title} — SELA`;
  }

  function renderAbout() {
    main.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">Mengenal kami</span>
          <h1>Ruang di antara cerita.</h1>
          <p class="page-intro">SELA hadir untuk mengangkat cerita, fenomena, dan hal-hal menarik yang sering berada di sela kehidupan sehari-hari anak muda.</p>
        </div>
      </section>
      <section class="page-content">
        <div class="container">
          <div class="about-intro">
            <div class="about-mark"><div class="about-word">SELA</div><span class="about-tag">CERITA ANAK MUDA JOGJA!</span></div>
            <div class="about-copy">
              <span class="eyebrow">Tentang SELA</span>
              <h2>Melihat Jogja dari sudut pandang anak muda.</h2>
              <p>SELA berarti ruang atau celah. Kami ingin memberi perhatian pada cerita, fenomena, dan hal menarik yang kerap terlewat dalam keseharian. Kami melihat Yogyakarta melalui pengalaman orang-orang yang tinggal, belajar, bekerja, dan bertumbuh di dalamnya.</p>
              <p>SELA merupakan media digital anak muda yang berfokus pada fenomena, cerita, budaya, tren, dan kehidupan anak muda di Yogyakarta.</p>
            </div>
          </div>
          <div class="about-detail-grid">
            <div class="about-detail"><h3>Arah media</h3><p>Melihat Jogja dari sudut pandang anak muda.</p></div>
            <div class="about-detail"><h3>Fokus media</h3><p>Fenomena, cerita, budaya, tren, dan kehidupan anak muda Jogja.</p></div>
            <div class="about-detail"><h3>Siapa yang kami tuju?</h3><p>Mahasiswa, pekerja muda, pencari kerja, dan anak muda yang tinggal atau beraktivitas di Yogyakarta.</p></div>
            <div class="about-detail"><h3>Empat pilar cerita</h3><p>SELA Cerita, SELA Lokal, SELA Suara, dan SELA Report menjadi kerangka editorial kami.</p></div>
          </div>
          <section class="team-section">
            ${sectionHeading("Tim SELA", "Tim penggagas Homeless Media / SELA.")}
            <div class="team-grid">
              ${DATA.team.map(name => {
                const initials = name.split(" ").map(part => part[0]).slice(0,2).join("").toUpperCase();
                return `<div class="team-card"><div class="team-avatar">${initials}</div><h3>${escapeHTML(name)}</h3><p>Tim SELA</p></div>`;
              }).join("")}
            </div>
          </section>
        </div>
      </section>`;
    document.title = "Tentang SELA — Cerita Anak Muda Jogja";
  }

  function renderContact() {
    main.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">Terhubung dengan SELA</span>
          <h1>Punya cerita untuk dibagikan?</h1>
          <p class="page-intro">Kami terbuka untuk cerita, ide liputan, kolaborasi, dan percakapan yang relevan dengan kehidupan anak muda di Yogyakarta.</p>
        </div>
      </section>
      <section class="page-content">
        <div class="container contact-grid">
          <div class="contact-copy">
            <span class="eyebrow">Kontak redaksi</span>
            <h2>Mulai percakapan.</h2>
            <p>Gunakan formulir ini sebagai rancangan awal kanal komunikasi SELA. Hubungkan ke email atau layanan backend sebelum digunakan secara publik.</p>
            <p><strong>Email redaksi:</strong><br>${DATA.site.contactEmail ? escapeHTML(DATA.site.contactEmail) : "Belum dikonfigurasi"}</p>
            <p><strong>Instagram:</strong><br>${escapeHTML(DATA.site.instagramHandle)}</p>
          </div>
          <form class="contact-card" id="contact-form">
            <div class="form-field"><label for="contact-name">Nama</label><input id="contact-name" name="name" required placeholder="Nama kamu"></div>
            <div class="form-field"><label for="contact-email">Email</label><input id="contact-email" name="email" type="email" required placeholder="nama@email.com"></div>
            <div class="form-field"><label for="contact-topic">Topik</label><input id="contact-topic" name="topic" required placeholder="Ide cerita, kolaborasi, atau lainnya"></div>
            <div class="form-field"><label for="contact-message">Pesan</label><textarea id="contact-message" name="message" required placeholder="Ceritakan pesanmu kepada redaksi SELA..."></textarea></div>
            <button class="button button-primary" type="submit">Periksa formulir <span class="button-arrow">↗</span></button>
            <p class="form-note">Formulir ini masih berupa demo frontend. Data tidak dikirim atau disimpan ke server.</p>
          </form>
        </div>
      </section>`;
    document.title = "Kontak — SELA";
  }

  function renderSearchResults(query) {
    const cleanQuery = query.trim();
    const results = cleanQuery
      ? DATA.articles.filter(article => `${article.title} ${article.excerpt} ${categoryName(article.category)} ${getArticleParagraphs(article).join(" ")}`.toLowerCase().includes(cleanQuery.toLowerCase()))
      : [];

    main.innerHTML = `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow">Pencarian SELA</span>
          <h1>Hasil pencarian.</h1>
          <p class="page-intro">${cleanQuery ? `Kata kunci: “${escapeHTML(cleanQuery)}”` : "Masukkan kata kunci untuk menemukan artikel atau ide cerita."}</p>
        </div>
      </section>
      <section class="page-content">
        <div class="container">
          ${cleanQuery ? `<p class="search-results-heading">Ditemukan ${results.length} hasil yang cocok.</p>` : ""}
          ${results.length
            ? `<div class="page-article-grid">${results.map(article => articleCard(article)).join("")}</div>`
            : `<div class="empty-state"><h2>${cleanQuery ? "Belum ada hasil." : "Mulai pencarian."}</h2><p>${cleanQuery ? "Coba kata kunci lain, misalnya “Jogja”, “anak kos”, atau “komunitas”." : "Gunakan tombol pencarian di bagian atas website."}</p><button class="button button-primary" type="button" data-search-open>Buka pencarian ↗</button></div>`}
        </div>
      </section>`;
    document.title = cleanQuery ? `Pencarian: ${cleanQuery} — SELA` : "Pencarian — SELA";
  }

  function renderNotFound() {
    main.innerHTML = `
      <section class="not-found container">
        <strong>404</strong>
        <h1>Halaman tidak ditemukan.</h1>
        <p>Mungkin ceritanya sedang berada di sela yang lain.</p>
        <a class="button button-primary" href="#/">Kembali ke beranda ↗</a>
      </section>`;
    document.title = "Halaman tidak ditemukan — SELA";
  }

  function setActiveNavigation(path) {
    document.querySelectorAll("[data-nav]").forEach(link => {
      const route = link.getAttribute("data-nav");
      const active = route === path || (path.startsWith("/kategori/") && route === path) || (path.startsWith("/artikel/") && route === "/kategori/report" && path.includes("jalan"));
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function closeMobileMenu() {
    mobileNav.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Buka menu");
  }

  function renderRoute() {
    const raw = decodeURIComponent(location.hash.slice(1) || "/");
    const [path, queryString = ""] = raw.split("?");
    closeMobileMenu();

    if (path === "/" || path === "") renderHome();
    else if (path.startsWith("/kategori/")) renderCategory(path.split("/")[2]);
    else if (path.startsWith("/artikel/")) renderArticle(path.split("/")[2]);
    else if (path === "/tentang") renderAbout();
    else if (path === "/kontak") renderContact();
    else if (path === "/search") renderSearchResults(new URLSearchParams(queryString).get("q") || "");
    else renderNotFound();

    setActiveNavigation(path);
    if (footer) footer.style.display = "block";
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openSearch() {
    searchOverlay.classList.add("is-open");
    searchOverlay.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    setTimeout(() => searchInput.focus(), 50);
  }

  function closeSearch() {
    searchOverlay.classList.remove("is-open");
    searchOverlay.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
  }

  document.addEventListener("click", event => {
    const openButton = event.target.closest("[data-search-open]");
    if (openButton) { openSearch(); return; }

    if (event.target.closest("[data-search-close]")) { closeSearch(); return; }

    const menuToggle = event.target.closest("[data-menu-toggle]");
    if (menuToggle) {
      const willOpen = mobileNav.hidden;
      mobileNav.hidden = !willOpen;
      menuButton.setAttribute("aria-expanded", String(willOpen));
      menuButton.setAttribute("aria-label", willOpen ? "Tutup menu" : "Buka menu");
      return;
    }

    const placeholder = event.target.closest("[data-placeholder-link]");
    if (placeholder) {
      showToast("Tautan Instagram dapat diatur di file js/data.js.");
      return;
    }

    const shareButton = event.target.closest("[data-share-article]");
    if (shareButton) {
      const title = shareButton.getAttribute("data-share-article");
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(title).then(() => showToast("Judul berhasil disalin.")).catch(() => showToast(title));
      } else {
        showToast(title);
      }
    }
  });

  document.getElementById("search-form").addEventListener("submit", event => {
    event.preventDefault();
    const query = searchInput.value.trim();
    closeSearch();
    location.hash = `/search?q=${encodeURIComponent(query)}`;
  });

  document.addEventListener("submit", event => {
    if (event.target.id === "contact-form") {
      event.preventDefault();
      if (!event.target.reportValidity()) return;
      showToast("Formulir valid. Hubungkan backend sebelum menerima pesan.");
      event.target.reset();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeSearch();
      closeMobileMenu();
    }
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      openSearch();
    }
  });

  window.addEventListener("hashchange", renderRoute);
  document.getElementById("current-year").textContent = new Date().getFullYear();
  renderRoute();
})();