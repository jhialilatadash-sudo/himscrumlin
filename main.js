document.addEventListener("mousemove", (e) => {
    const grid = document.getElementById("moveGrid");

    const x = (e.clientX / window.innerWidth - 0.5) * 30; 
    const y = (e.clientY / window.innerHeight - 0.5) * 30;

    grid.style.transform = `translate(${x}px, ${y}px)`;
});
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Change icon when dark mode is active
    if (document.body.classList.contains("dark-mode")) {
        toggle.textContent = "☀️";  // Light mode icon
    } else {
        toggle.textContent = "🌙";  // Dark mode icon
        // console.log("changed.");
        
    }
});