const button = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

button.addEventListener("click", function() {

surprise.classList.remove("hidden");

button.innerHTML = "MISSION COMPLETED 🏆";

button.disabled = true;

button.style.opacity = "0.6";

surprise.scrollIntoView({
behavior: "smooth",
block: "center"
});

});