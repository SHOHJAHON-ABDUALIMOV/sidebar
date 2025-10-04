const toggleBtn = document.getElementById("toggleBtn");
const sidebar = document.getElementById("sidebar");
const closeBtn = document.querySelector(".close-btn");
let isSidebarOpen = false;
toggleBtn.addEventListener("click", () => {
  if (isSidebarOpen) {
    sidebar.style.right = "-250px";
  } else {
    sidebar.style.right = "0";
  }
  isSidebarOpen = !isSidebarOpen;
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && isSidebarOpen) {
    sidebar.style.right = "-250px";
    isSidebarOpen = false;
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !isSidebarOpen) {
    sidebar.style.right = "0";
    isSidebarOpen = true;
  }
});
closeBtn.addEventListener("click", () => {
  sidebar.style.right = "-250px";
  isSidebarOpen = false;
});
