// get array of all course cards from the DOM
const courseSections = document.querySelectorAll(".course-card");

for (const section of courseSections) {
    // Get the delete button inside of the course section
    const deleteBtn = section.querySelector(".delete-btn")
    deleteBtn.addEventListener("click", () => {
        section.remove();
    })
}