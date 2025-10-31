// Navbar toggle for mobile
const toggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');
toggle.addEventListener('click', () => menu.classList.toggle('active'));

// Video modal logic
const playButton = document.getElementById('playButton');
const videoModal = document.getElementById('videoModal');
const closeBtn = document.getElementById('closeBtn');
const videoFrame = document.getElementById('videoFrame');

// Fix: directly load your local MP4 with autoplay parameter
const videoURL = "./login.mp4"; // local video

playButton.addEventListener('click', () => {
  videoModal.style.display = "flex";
  
  // replace iframe with <video> tag dynamically for better playback
  videoModal.innerHTML = `
    <div class="video-container">
      <span class="close-btn" id="closeBtn">&times;</span>
      <video id="videoPlayer" width="100%" controls autoplay>
        <source src="${videoURL}" type="video/mp4">
        Your browser does not support the video tag.
      </video>
    </div>
  `;

  // Re-bind close button functionality
  document.getElementById('closeBtn').addEventListener('click', () => {
    videoModal.style.display = "none";
    videoModal.innerHTML = ''; // remove video to stop playback
  });
});

// Close modal if clicked outside
window.addEventListener('click', (e) => {
  if (e.target === videoModal) {
    videoModal.style.display = "none";
    videoModal.innerHTML = ''; // remove video to stop playback
  }
});
// Example click action for arrow buttons
document.querySelectorAll(".arrow-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("You clicked the arrow button!");
    });
});
// Stats number counter
const stats = document.querySelectorAll(".stat-number");

stats.forEach(stat => {
    let target = +stat.getAttribute("data-target");
    let count = 0;
    let speed = target / 200;

    const updateNumber = () => {
        if (count < target) {
            count += speed;
            stat.innerText = Math.ceil(count).toLocaleString() + (target >= 1000000 ? "+" : "");
            requestAnimationFrame(updateNumber);
        }
    };

    updateNumber();
});
// Contact button
document.querySelector(".submit-btn").addEventListener("click", () => {
    alert("Thanks! We will contact you soon.");
});
