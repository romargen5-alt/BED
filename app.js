const internships = [
  {
    title: "Стажёр в школе №14",
    category: "Образование",
    city: "Бишкек",
    org: "Средняя школа №14",
    format: "Очно",
  },
  {
    title: "Стажёр в коммерческом банке",
    category: "Банки",
    city: "Бишкек",
    org: "Kyrgyz Finance Bank",
    format: "Гибрид",
  },
  {
    title: "IT-стажёр Frontend",
    category: "IT",
    city: "Ош",
    org: "Digital Nomad Lab",
    format: "Удалённо",
  },
  {
    title: "Стажёр в частной школе",
    category: "Образование",
    city: "Ош",
    org: "Nova School",
    format: "Очно",
  },
  {
    title: "Стажёр аналитик в банке",
    category: "Банки",
    city: "Каракол",
    org: "Ala-Too Bank",
    format: "Очно",
  },
  {
    title: "Стажёр в клинике",
    category: "Медицина",
    city: "Бишкек",
    org: "City Med",
    format: "Очно",
  },
  {
    title: "Стажёр в HR отдел",
    category: "HR",
    city: "Джалал-Абад",
    org: "People First",
    format: "Гибрид",
  },
  {
    title: "Маркетинг стажёр",
    category: "Маркетинг",
    city: "Бишкек",
    org: "Spark Agency",
    format: "Удалённо",
  },
];

const categoryFilter = document.getElementById("categoryFilter");
const cityFilter = document.getElementById("cityFilter");
const searchInput = document.getElementById("searchInput");
const internshipsList = document.getElementById("internshipsList");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");

function uniqueValues(items, key) {
  return [...new Set(items.map((item) => item[key]))].sort((a, b) =>
    a.localeCompare(b, "ru")
  );
}

function fillSelect(select, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.append(option);
  });
}

function createCard(item) {
  const card = document.createElement("article");
  card.className = "card";

  card.innerHTML = `
    <h3>${item.title}</h3>
    <p class="meta">${item.org}</p>
    <p class="meta">${item.city}</p>
    <div class="tags">
      <span class="tag">${item.category}</span>
      <span class="tag">${item.format}</span>
    </div>
  `;

  return card;
}

function filterInternships() {
  const category = categoryFilter.value;
  const city = cityFilter.value;
  const query = searchInput.value.trim().toLowerCase();

  const filtered = internships.filter((item) => {
    const inCategory = category === "all" || item.category === category;
    const inCity = city === "all" || item.city === city;
    const inQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.org.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);

    return inCategory && inCity && inQuery;
  });

  internshipsList.innerHTML = "";
  filtered.forEach((item) => internshipsList.append(createCard(item)));

  resultsCount.textContent = `${filtered.length} предложений`;
  emptyState.classList.toggle("hidden", filtered.length !== 0);
}

fillSelect(categoryFilter, uniqueValues(internships, "category"));
fillSelect(cityFilter, uniqueValues(internships, "city"));

categoryFilter.addEventListener("change", filterInternships);
cityFilter.addEventListener("change", filterInternships);
searchInput.addEventListener("input", filterInternships);

filterInternships();
