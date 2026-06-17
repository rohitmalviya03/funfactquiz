const facts = [
  {text:"Bananas are berries, but strawberries aren’t.", category:"science"},
  {text:"Sharks existed before trees.", category:"history"},
  {text:"Octopuses have three hearts.", category:"animals"},
  {text:"A day on Venus is longer than a year.", category:"space"},
  {text:"The first computer virus was created in 1986.", category:"technology"},
  {text:"India has the world’s largest postal network.", category:"india"},
  {text:"Your stomach gets a new lining every 3-4 days.", category:"human"},
  // Add more facts until you reach 50+
];

const factCard = document.getElementById("factCard");
const factText = document.getElementById("factText");
const newFactBtn = document.getElementById("newFact");
const copyBtn = document.getElementById("copyFact");
const shareBtn = document.getElementById("shareFact");
const saveBtn = document.getElementById("saveFact");
const categoryFilter = document.getElementById("categoryFilter");
const searchBar = document.getElementById("searchBar");
const dailyFact = document.getElementById("dailyFact");

function getRandomFact() {
  let filtered = facts.filter(f => categoryFilter.value==="all" || f.category===categoryFilter.value);
  let searchTerm = searchBar.value.toLowerCase();
  if(searchTerm) filtered = filtered.filter(f => f.text.toLowerCase().includes(searchTerm));
  return filtered[Math.floor(Math.random()*filtered.length)];
}

function showFact() {
  let fact = getRandomFact();
  factText.textContent = "Did you know? " + fact.text;
}

factCard.addEventListener("click", ()=> factCard.classList.toggle("flipped"));
newFactBtn.addEventListener("click", showFact);

copyBtn.addEventListener("click", ()=> navigator.clipboard.writeText(factText.textContent));
shareBtn.addEventListener("click", ()=> {
  if(navigator.share) navigator.share({text: factText.textContent});
});
saveBtn.addEventListener("click", ()=> {
  let saved = JSON.parse(localStorage.getItem("favorites")) || [];
  saved.push(factText.textContent);
  localStorage.setItem("favorites", JSON.stringify(saved));
  alert("Saved!");
});

// Daily Fact
let todayIndex = new Date().getDate() % facts.length;
dailyFact.textContent = "🌟 Daily Fact: " + facts[todayIndex].text;

showFact();
