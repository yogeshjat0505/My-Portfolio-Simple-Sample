const profileImage = document.getElementById("profileImage");
const audio = document.getElementById("profileAudio");

profileImage.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
});
