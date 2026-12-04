
// Toast Notification
function showToast(message, type) {

    const container = document.getElementById("toastContainer");

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("remove");

        setTimeout(() => {
            toast.remove();
        }, 350);

    }, 3000);
}


// Skeleton Loading Animation
let loadingTimer;

function startLoading() {

    const skeleton = document.getElementById("skeleton");
    const content = document.getElementById("loadedContent");

    clearTimeout(loadingTimer);

    skeleton.classList.remove("hidden");
    content.classList.add("hidden");

    loadingTimer = setTimeout(() => {

        skeleton.classList.add("hidden");
        content.classList.remove("hidden");

        showToast("Content loaded successfully!", "success");

    }, 2000);
}


// Toggle Switch
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("change", function () {

    document.body.classList.toggle("light-mode", this.checked);

    document.getElementById("toggleText").textContent =
        this.checked ? "Light mode is ON" : "Dark mode is OFF";

    showToast(
        this.checked ? "Light mode enabled" : "Dark mode enabled",
        "info"
    );
});


// Progress Bar
let progressTimer;

function startProgress() {

    const bar = document.getElementById("progressBar");
    const text = document.getElementById("progressText");

    clearInterval(progressTimer);

    let progress = 0;

    bar.style.width = "0%";
    text.textContent = "0% completed";

    progressTimer = setInterval(() => {

        progress += 5;

        bar.style.width = progress + "%";
        text.textContent = progress + "% completed";

        if (progress >= 100) {

            clearInterval(progressTimer);

            showToast("Progress completed!", "success");
        }

    }, 100);
}


// Modal Popup
function openModal() {

    document.getElementById("modal").classList.add("active");

}

function closeModal() {

    document.getElementById("modal").classList.remove("active");

}


// Close modal by clicking outside
document.getElementById("modal").addEventListener("click", function(event) {

    if (event.target === this) {
        closeModal();
    }

});


// Initial loading
window.addEventListener("DOMContentLoaded", () => {

    startLoading();

});
