const qrService = "https://api.qrserver.com/v1/create-qr-code/";

function buildGameLinks() {
  const cards = document.querySelectorAll(".game-card");

  cards.forEach((card) => {
    const path = card.dataset.gamePath;
    const gameUrl = new URL(path, window.location.origin).toString();
    const qr = card.querySelector(".qr");
    const linkText = card.querySelector(".link-text");

    qr.src = `${qrService}?size=360x360&margin=14&data=${encodeURIComponent(gameUrl)}`;
    linkText.textContent = gameUrl;
  });
}

buildGameLinks();
