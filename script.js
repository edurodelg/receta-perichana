// Botón de compartir: solo aparece si el navegador soporta la Web Share API.
(function () {
  var share = document.getElementById("share");
  if (!share || !navigator.share) return;
  share.hidden = false;
  share.addEventListener("click", function () {
    navigator
      .share({ title: document.title, url: location.href.split("#")[0].split("?")[0] })
      .catch(function () {});
  });
})();
