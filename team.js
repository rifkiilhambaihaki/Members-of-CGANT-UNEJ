const ketua = {
  name: "Prof. Drs. Dafik, M.Sc., Ph.D.",
  title:
    "Chairman of PUI-PT CGANT UNEJ<br>President for Indonesian Mathematics Society (IndoMS)",
  photo: "img/Prof Dafik.jpg",
  links: [
    {
      label: "Google Scholar Profile",
      url: "https://scholar.google.com/citations?user=ZSboGXkAAAAJ&hl=en&oi=ao",
    },
    {
      label: "Curriculum Vitae",
      url: "http://cgant-unej.or.id/wp-content/uploads/2025/07/CV-Prof-Dafik.pdf",
    },
    {
      label: "Scopus Profile",
      url: "https://www.scopus.com/authid/detail.uri?authorId=24281263600",
    },
    {
      label: "Sinta Profile",
      url: "https://sinta.kemdikbud.go.id/authors/profile/5982062",
    },
    {
      label: "WOS Profile",
      url: "https://www.webofscience.com/wos/author/record/1943824",
    },
  ],
};

function renderKetua(ketua) {
  const ketuaContainer = document.getElementById("ketuaContainer");
  const card = document.createElement("div");
  card.className = "member-card ketua-card show"; // class khusus
  card.innerHTML = `
    <img src="${ketua.photo}" class="member-photo" alt="${ketua.name}">
    <div class="member-name">${ketua.name}</div>
    <div class="member-title">${ketua.title}</div>
    <div class="member-links">
      ${ketua.links
        .map(
          (link) => `<a href="${link.url}" target="_blank">${link.label}</a>`
        )
        .join("")}
    </div>
  `;
  ketuaContainer.appendChild(card);
}

renderKetua(ketua);

const teamMembers = [
  {
    name: "Prof. Drs. Slamin, M.Comp.Sc., Ph.D.",
    title: "",
    photo: "img/Prof Slamin.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=O5XiwWIAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57202201001",
      },
      {
        label: "Sinta Profile",
        url: "https://sinta.kemdikbud.go.id/authors/profile/55671",
      },
    ],
  },
  {
    name: "Prof. Dr. Saiful Bukhori, S.T., M.Kom.",
    title: "",
    photo: "img/Prof Saiful.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=OEa4NAkAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=37071915000",
      },
      {
        label: "Sinta Profile",
        url: "https://sinta.kemdikbud.go.id/authors/profile/5975640",
      },
    ],
  },
  {
    name: "Prof. Antonius Cahya P., M.App.Sc., Ph.D.",
    title: "",
    photo: "img/Prof Anton.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=euKwO2MAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57194224570",
      },
      {
        label: "Sinta Profile",
        url: "https://sinta.kemdikbud.go.id/authors/profile/5984024",
      },
    ],
  },
  {
    name: "Dr. Ika Hesti Agustin, S.Si., M.Si.",
    title: "",
    photo: "img/Bu Ika.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=iikwzpQAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57189004242",
      },
      {
        label: "Sinta Profile",
        url: "https://sinta.kemdikbud.go.id/authors/profile/55574",
      },
    ],
  },
  {
    name: "Dr. Arika Indah Kristiana, S.Si., M.Pd.",
    title: "",
    photo: "img/Bu Arika.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=tCotCzIAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57202194975",
      },
      {
        label: "Sinta Profile",
        url: "https://sinta.kemdikbud.go.id/authors/profile/5997996",
      },
    ],
  },
  {
    name: "Dr. Kiswara Agung Santoso, S.Si., M.Kom.",
    title: "",
    photo: "img/Pak Kiswara.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=BI-yP6AAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57202319424",
      },
      {
        label: "Sinta Profile",
        url: "https://sinta.kemdikbud.go.id/authors/profile/6009453",
      },
    ],
  },
  {
    name: "Dr. Ridho Alfarisi, S.Pd., M.Si.",
    title: "",
    photo: "img/Pak Ridho.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=pStwNygAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57190940121",
      },
      {
        label: "Sinta Profile",
        url: "https://sinta.kemdikbud.go.id/authors/profile/6117983",
      },
    ],
  },
  {
    name: "Dr.Zainur Rasyid Ridlo, S.Pd., M.Pd.",
    title: "",
    photo: "img/Pak Zain.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=RpEG3kEAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57201673918",
      },
      {
        label: "Sinta Profile",
        url: "https://sinta.kemdikbud.go.id/authors/profile/6118250",
      },
    ],
  },
  {
    name: "Rafiantika Megahnia Prihandini, S.Pd., M.Si.",
    title: "",
    photo: "img/Bu Rafi.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=-V_Yf50AAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57194851182",
      },
      {
        label: "Sinta Profile",
        url: "https://sinta.kemdikbud.go.id/authors/profile/6121562",
      },
    ],
  },
  {
    name: "Robiatul Adawiyah, S.Pd., M.Si.",
    title: "",
    photo: "img/Bu Obi.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=m38FLHkAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57206405233",
      },
      {
        label: "Sinta Profile",
        url: "https://sinta.kemdikbud.go.id/authors/profile/6123563",
      },
    ],
  },
  {
    name: "Elsa Yuli Kurniawati, S.Pd., M.Si.",
    title: "",
    photo: "img/Bu Elsa.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=7aA7MdUAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57200645610",
      },
      // { label: "Sinta Profile", url: "#" },
    ],
  },
  {
    name: "Rosanita Nisviasari, S.Si., M.Si.",
    title: "",
    photo: "img/Bu Anis.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=ef03VLYAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57200654439",
      },
      // { label: "Sinta Profile", url: "#" },
    ],
  },
  {
    name: "Ika Nur Maylisa, S.Pd., M.Pd.",
    title: "",
    photo: "img/Bu Maylisa.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=hNaptPkAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57216271673",
      },
      // { label: "Sinta Profile", url: "#" },
    ],
  },
  {
    name: "Rifki Ilham Baihaki, S.Si., M.Mat.",
    title: "",
    photo: "img/Pak Rifki.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=IQgblnUAAAAJ&hl=id&authuser=1",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57575896900",
      },
      // { label: "Sinta Profile", url: "#" },
    ],
  },
  {
    name: "Indah Lutfiyatul M., S.Pd., M.Pd.",
    title: "",
    photo: "img/Bu Indah.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=ffU-LyEAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=57222638044",
      },
      // { label: "Sinta Profile", url: "#" },
    ],
  },
  {
    name: "Excelsa Suli Wildhatul J., S.Pd., M.Pd.",
    title: "",
    photo: "img/Bu Excelsa.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=BkQAGhoAAAAJ&hl=id&oi=ao",
      },
      {
        label: "Scopus Profile",
        url: "https://www.scopus.com/authid/detail.uri?authorId=59250533600",
      },
      // { label: "Sinta Profile", url: "#" },
    ],
  },
  {
    name: "Syabana Nurin Nadia Aziz, S.Pd., M.Pd.",
    title: "",
    photo: "img/Asya.jpg",
    links: [
      {
        label: "Google Scholar Profile",
        url: "https://scholar.google.com/citations?user=bp-HvooAAAAJ&hl=id&oi=ao",
      },
      // { label: "Scopus Profile", url: "#" },
      // { label: "Sinta Profile", url: "#" },
    ],
  },
  {
    name: "Khusnul Hotimatus Agustina, S.Pd., M.Pd.",
    title: "",
    photo: "img/Khusnul.jpg",
    links: [
      { label: "Google Scholar Profile", url: "#" },
      // { label: "Scopus Profile", url: "#" },
      // { label: "Sinta Profile", url: "#" },
    ],
  },
  // Tambahkan anggota lain sesuai kebutuhan
];

const teamGrid = document.getElementById("teamGrid");
teamMembers.forEach((member, idx) => {
  const card = document.createElement("div");
  card.className = "member-card";
  card.innerHTML = `
    <div style="position:relative;">
      <img src="${member.photo}" class="member-photo" alt="${member.name}">
    </div>
    <div class="member-name">${member.name}</div>
    <div class="member-title">${member.title}</div>
    <div class="member-links">
      ${member.links
        .map(
          (link) => `<a href="${link.url}" target="_blank">${link.label}</a>`
        )
        .join("")}
    </div>
  `;
  teamGrid.appendChild(card);

  // Animasi muncul dengan delay bertahap
  setTimeout(() => card.classList.add("show"), 150 * idx);
});
