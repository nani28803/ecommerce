// Scroll button
window.onscroll = function () {
  let btn = document.getElementById("topBtn");
  if (document.documentElement.scrollTop > 100) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

function scrollTopPage() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}