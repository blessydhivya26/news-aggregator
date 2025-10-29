const API_KEY = "YOUR_NEWSAPI_KEY"; // 🔑 Replace with your actual API key
const BASE_URL = "https://newsapi.org/v2/top-headlines?country=us";
const newsContainer = document.getElementById("newsContainer");
const loader = document.getElementById("loader");
const errorDiv = document.getElementById("error");
const categorySelect = document.getElementById("categorySelect");
const fetchNewsBtn = document.getElementById("fetchNewsBtn");

// Restore last selected category from sessionStorage
const savedCategory = sessionStorage.getItem("selectedCategory");
if (savedCategory) {
  categorySelect.value = savedCategory;
}

// --- Fetch Top Headlines (Promises) ---
function fetchTopHeadlines() {
  loader.style.display = "block";
  errorDiv.textContent = "";
  newsContainer.innerHTML = "";

  fetch(`${BASE_URL}&category=${categorySelect.value}&apiKey=${API_KEY}`)
    .then((res) => {
      if (!res.ok) throw new Error("Failed to fetch news. Check API key or quota.");
      return res.json();
    })
    .then((data) => {
      if (data.status !== "ok") throw new Error(data.message);
      displayNews(data.articles);
    })
    .catch((err) => {
      errorDiv.textContent = "⚠️ " + err.message;
    })
    .finally(() => {
      loader.style.display = "none";
    });
}

// --- Fetch Filtered News (Async/Await) ---
async function fetchFilteredNews() {
  loader.style.display = "block";
  errorDiv.textContent = "";
  newsContainer.innerHTML = "";

  try {
    const res = await fetch(`${BASE_URL}&category=${categorySelect.value}&apiKey=${API_KEY}`);
    if (!res.ok) throw new Error("Error fetching filtered news.");
    const data = await res.json();
    if (data.status !== "ok") throw new Error(data.message);
    displayNews(data.articles);
  } catch (err) {
    errorDiv.textContent = "⚠️ " + err.message;
  } finally {
    loader.style.display = "none";
  }
}

// --- Display News Cards ---
function displayNews(articles) {
  if (articles.length === 0) {
    newsContainer.innerHTML = "<p>No articles found.</p>";
    return;
  }

  articles.forEach((article) => {
    const card = document.createElement("div");
    card.className = "news-card";
    card.innerHTML = `
      <img src="${article.urlToImage || 'https://via.placeholder.com/400x200'}" alt="News Image">
      <div class="news-content">
        <h3>${article.title}</h3>
        <p>${article.description ? article.description.slice(0, 100) + "..." : "No description available."}</p>
        <a href="${article.url}" target="_blank">Read More →</a>
      </div>
    `;
    newsContainer.appendChild(card);
  });
}

// --- Category Change Event ---
categorySelect.addEventListener("change", () => {
  sessionStorage.setItem("selectedCategory", categorySelect.value);
  fetchFilteredNews();
});

// --- Manual Refresh Button ---
fetchNewsBtn.addEventListener("click", fetchFilteredNews);

// --- Initial Load ---
fetchTopHeadlines();
