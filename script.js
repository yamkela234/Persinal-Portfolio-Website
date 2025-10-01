// Tab Switching Functionality
const tabLinks = document.querySelectorAll(".tab-links");
const tabContents = document.querySelectorAll(".tab-contents");

tabLinks.forEach((tab, index) => {
  tab.addEventListener("click", () => {
    // Remove active classes
    tabLinks.forEach(link => link.classList.remove("active-link"));
    tabContents.forEach(content => content.classList.remove("active-tab"));

    // Add active classes
    tab.classList.add("active-link");
    tabContents[index].classList.add("active-tab");
  });
});

// Project Filter
const filterBtns = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active from all buttons
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.getAttribute("data-filter");

    projects.forEach(project => {
      if (category === "all" || project.getAttribute("data-category") === category) {
        project.style.display = "block";
      } else {
        project.style.display = "none";
      }
    });
  });
});
