var api_key = "FKt7wnZwMZdIwC9iOuSi7akbnXxvYWCH";

(async function() {
  const cont = document.getElementById('cont')
  let url = `https://api.giphy.com/v1/gifs/random?api_key=${api_key}&rating=g`;
  fetch(`https://corsproxy.io/?${encodeURIComponent(url)}`, {
  }).then(response => response.json())
    .then(result => {
      console.log(result)
      cont.innerHTML = `<img src=${result.data.images.original.url}>`;
    });
})();
