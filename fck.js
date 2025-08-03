// Load profile info
document.addEventListener("DOMContentLoaded", () => {
  // Isi data
  document.getElementById("profileImg").src = "https://files.catbox.moe/ay0w3j.jpg";
  document.getElementById("profileName").textContent = "Rellzzexercist";
  document.getElementById("profileRole").textContent = "Developer";
  document.getElementById("profileEmail").textContent = "rellzzexercist@neonet.com";
  document.getElementById("profileLocation").textContent = "Neo-Tokyo, Digital World";
  document.getElementById("contactText").textContent = "Contact Me";

  // Klik Contact
  document.getElementById("contactBox").addEventListener("click", () => {
    window.open("https://wa.me/237657669433", "_blank");
  });

  // Load particles
  particlesJS("particles-js", {
    particles: {
      number: { value: 80 },
      color: { value: "#00bcd4" },
      shape: { type: "circle" },
      opacity: { value: 0.4 },
      size: { value: 3 },
      line_linked: {
        enable: true,
        distance: 150,
        color: "#00bcd4",
        opacity: 0.3,
        width: 1
      },
      move: {
        enable: true,
        speed: 2
      }
    },
    interactivity: {
      events: {
        onhover: { enable: true, mode: "repulse" }
      }
    },
    retina_detect: true
  });

  // Play music
  const music = document.getElementById("bgMusic");
  music.volume = 0.4;
  music.play().catch(() => {
    console.warn("Autoplay blocked.");
  });
});