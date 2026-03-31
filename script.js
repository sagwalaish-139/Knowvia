const input = document.getElementById("searchInput");
const result = document.getElementById("result");
const loading = document.getElementById("loading");

function searchTopic() {
  let topic = input.value;

  loading.innerText = "Loading...";
  result.innerHTML = "";

  fetch("https://en.wikipedia.org/api/rest_v1/page/summary/" + topic)
    .then(function(res) {
      return res.json();
    })
    .then(function(data) {
      loading.innerText = "";

      result.innerHTML =
        "<h2>" + data.title + "</h2>" +
        "<p>" + data.extract + "</p>";
    })
    .catch(function() {
      loading.innerText = "Error";
    });
}
