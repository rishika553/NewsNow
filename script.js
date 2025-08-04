 const navItems = document.querySelectorAll(".nav-item");
const searchBtn = document.querySelector(".search-button");
const searchInput = document.querySelector(".news-input");
const API_KEY="ab71df899e89433b92b8d6a37f28d6b8";
const url ="https://newsapi.org/v2/everything?q=";
window.addEventListener('load' ,() => fetchNews("India"));
async function fetchNews (query) {
    const res = await fetch(`${url}${query}&apikey=${API_KEY}`);
    const data= await res.json();
    console.log(data);
bindData(data.articles);
}
function bindData(articles){
    const cardsContainer = document.getElementById('cards-container');
    const newsCardTemplate = document.getElementById('template-news-card')

    cardsContainer.innerHTML= "";

    articles.forEach((article) => {
        if(!article.urlToImage) return;
        const cardClone = newsCardTemplate.content.cloneNode(true);
        fillDataInCard(cardClone,article );
        cardsContainer.appendChild(cardClone);
    });
}
function  fillDataInCard(cardClone,article ) {
    const newsImg = cardClone.querySelector('.news-img');
    const newsTitle = cardClone.querySelector('.news-title');
    const newsSource = cardClone.querySelector('.news-source');
    const newsDesc = cardClone.querySelector('.news-desc');

    newsImg.src = article.urlToImage;
    newsTitle.innerHTML = article.title;
    newsDesc.innerHTML = article.description;

    const date = new Date(article.publishedAt).toLocaleString("en-US",{
        timeZone : "Asia/Jakarta"
    });
    newsSource.innerHTML = `${article.source.name} ·${date}`;
// Clickable card
    cardClone.querySelector(".card").addEventListener("click", () => {
        window.open(article.url, "_blank");
    });
}
async function fetchNews(query) {
    try {
        const res = await fetch(`${url}${query}&apikey=${API_KEY}`);
        const data = await res.json();

        if (data.articles.length === 0) {
            document.getElementById("cards-container").innerHTML = "<h3>No articles found.</h3>";
            return;
        }

        bindData(data.articles);
    } catch (error) {
        console.error("Error fetching news:", error);
        document.getElementById("cards-container").innerHTML = "<h3>Failed to load news. Try again later.</h3>";
    }
}


navItems.forEach(item => {
    item.addEventListener("click", () => {
        const category = item.getAttribute("data-category") || item.innerText;
        fetchNews(category);
    });
});

searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (!query) return;
    fetchNews(query);
});
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});
