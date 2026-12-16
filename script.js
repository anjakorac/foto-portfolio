const photos = [
  {
    title: "Magla nad Fruškom gorom",
    topic: "priroda",
    meta: "50mm • f/4 • Jutarnje svetlo",
    gradient: "linear-gradient(135deg, #1e3a8a, #0f766e)",
    desc: "Rani jutarnji kadar dok se magla još zadržava u dolinama i probijaju prvi sunčevi zraci."
  },
  {
    title: "Kišno veče u centru grada",
    topic: "grad",
    meta: "35mm • f/2.8 • Ulični odsjaji",
    gradient: "linear-gradient(135deg, #312e81, #9d174d)",
    desc: "Refleksije uličnih svetiljki i semafora na mokrom asfaltu posle pljuska."
  },
  {
    title: "Geometrija moderne fasade",
    topic: "arhitektura",
    meta: "24mm • f/8 • Simetrija",
    gradient: "linear-gradient(135deg, #334155, #b45309)",
    desc: "Oštre linije stakla i betona uhvaćene pod jakim bočnim svetlom."
  },
  {
    title: "Mirno jezero u sumrak",
    topic: "priroda",
    meta: "35mm • f/5.6 • Zlatni sat",
    gradient: "linear-gradient(135deg, #0f172a, #0284c7)",
    desc: "Mirna površina vode koja oslikava prelaze neba neposredno pred zalazak sunca."
  },
  {
    title: "Tramvajska stanica u gužvi",
    topic: "grad",
    meta: "50mm • f/2.0 • Dokumentarni kadar",
    gradient: "linear-gradient(135deg, #4c1d95, #be123c)",
    desc: "Svakodnevni gradski ritam i pokret ljudi u popodnevnom špicu."
  },
  {
    title: "Stepenište i senke",
    topic: "arhitektura",
    meta: "28mm • f/7.1 • Kontrast",
    gradient: "linear-gradient(135deg, #1e293b, #475569)",
    desc: "Ritmičan niz stepenika i dugih senki koji vodi pogled kroz kadar."
  }
];

const galleryEl = document.getElementById("gallery");
const filterBtns = document.querySelectorAll("#photo-filters .filter-btn");
const modal = document.getElementById("modal");
const closeModalBtn = document.getElementById("close-modal");
const modalTopic = document.getElementById("modal-topic");
const modalTitle = document.getElementById("modal-title");
const modalMeta = document.getElementById("modal-meta");
const modalDesc = document.getElementById("modal-desc");

function renderGallery(topic) {
  galleryEl.innerHTML = "";
  const items = topic === "all" ? photos : photos.filter((p) => p.topic === topic);

  items.forEach((photo) => {
    const card = document.createElement("article");
    card.className = "photo-card";
    card.innerHTML = `
      <div class="frame" style="background: ${photo.gradient};">${photo.meta}</div>
      <div class="photo-body">
        <h2>${photo.title}</h2>
        <p>Kategorija: ${photo.topic}</p>
      </div>
    `;
    card.addEventListener("click", () => {
      modalTopic.textContent = photo.topic;
      modalTitle.textContent = photo.title;
      modalMeta.textContent = photo.meta;
      modalDesc.textContent = photo.desc;
      modal.classList.remove("hidden");
    });
    galleryEl.appendChild(card);
  });
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.topic);
  });
});

closeModalBtn.addEventListener("click", () => modal.classList.add("hidden"));
modal.addEventListener("click", (e) => {
  if (e.target === modal) modal.classList.add("hidden");
});

renderGallery("all");