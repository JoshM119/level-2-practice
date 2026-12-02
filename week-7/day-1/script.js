// Week 7: My TV/Movie Journal (we build this together)

const searchBox = document.getElementById("search-box");
const searchButton = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const favoritesList = document.getElementById("favorites");
const clearButton = document.getElementById("clear-btn");

let favorites = [];

// Step 1: search and show the names
//   - Make an async function called searchShows.
//   - Inside it: make url with searchBox.value on the end of
//     https://api.tvmaze.com/search/shows?q=
//   - Fetch url into response, then response.json() into data.
//   - Set results.textContent to "".
//   - forEach over data: make an li called row with the text item.show.name.
//     When row is clicked, call addFavorite(item.show.name). Add row to results.
//   - After the function: searchButton calls searchShows on click.

async function searchShows() {
  console.log("asking for:", searchBox.value);
  const url = `https://api.tvmaze.com/search/shows?q=${searchBox.value}`;
  console.log("From url:", url);

  const response = await fetch(url);
  const data = await response.json();
  console.log(data);

  results.textContent = "";

  data.forEach(function (item) {
    const row = document.createElement("li");
    row.className = "list-group-item list-group-item-action";
    row.textContent = item.show.name;
    row.addEventListener("click", function () {
      addFavorite(item.show.name);
    });
    results.appendChild(row);
  });
}

searchButton.addEventListener("click", searchShows);

// Step 2: click a name to add it to favorites, and save it
//   - Make a function called addFavorite that takes name.
//   - Push name into favorites.
//   - Save favorites in localStorage as "favorites" (use JSON.stringify).
//   - Call showFavorites().

function addFavorite(name) {
  favorites.push(name);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  showFavorites();
}

// Step 3: show the favorites list
//   - Make a function called showFavorites.
//   - Set favoritesList.textContent to "".
//   - forEach over favorites: make an li called row with the text name.
//     Add row to favoritesList.

function showFavorites() {
  favoritesList.textContent = "";
  favorites.forEach(function (name) {
    const row = document.createElement("li");
    row.className = "list-group-item list-group-item-action";
    row.textContent = name;
    favoritesList.appendChild(row);
  });
}

// Step 4: load saved favorites when the page opens (not inside a function)
//   - Get "favorites" from localStorage into a variable called saved.
//   - If saved has something, JSON.parse it into favorites.
//   - Call showFavorites().

const saved = localStorage.getItem("favorites");
if (saved) {
  favorites = JSON.parse(saved);
}

showFavorites();
