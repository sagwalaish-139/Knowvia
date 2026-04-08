const input = document.getElementById("searchInput");
const result = document.getElementById("result");
const loading = document.getElementById("loading");

let originalResults = [];


function searchTopic() {
  let topic = input.value;

  loading.innerText = "Loading...";
  result.innerHTML = "";

  fetch(`https://en.wikipedia.org/w/rest.php/v1/search/title?q=${topic}&limit=5`)
    .then(res => res.json())
    .then(data => {

      let promises = data.pages.map(item => {
        return fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${item.title}`)
          .then(res => res.json());
      });

      Promise.all(promises).then(fullData => {
        loading.innerText = "";
        originalResults = fullData;
        displayResults(originalResults);
      });

    })
    .catch(() => {
      loading.innerText = "Error loading data";
    });
}


function displayResults(data) {
  result.innerHTML = data.map(item => {
    return `
      <div class="card">
        <h3>${item.title}</h3>
        <p>${item.extract || "No description available"}</p>
      </div>
    `;
  }).join("");
}


function filterShort() {
  let filtered = originalResults.filter(item =>
    item.extract && item.extract.split(" ").length < 60
  );
  displayResults(filtered);
}


function sortAZ() {
  let sorted = [...originalResults].sort((a, b) =>
    a.title.localeCompare(b.title)
  );
  displayResults(sorted);
}


function resetData() {
  displayResults(originalResults);
}