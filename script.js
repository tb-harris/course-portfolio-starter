// get array of all course cards from the DOM
const courseSections = document.querySelectorAll(".course-card");

// Iterate over each course section
for (const section of courseSections) {
    // Get the delete button inside of the course section
    const deleteBtn = section.querySelector(".delete-btn");

    /*
    TODO:
    1. Update your jinja template for index.html to have some way of
    keeping track of each course's id. (ex: assign it to the id attribute of the section).

    2. 

    Optional: You can also change the <a> tag for the delete link to not be a link so that it doesn't
    take you to the top of the page when you click on it. Use css so that when hovering, you still get
    the mouse pointer.
     */
    const courseId = null;

    deleteBtn.addEventListener("click", () => {
        // send a POST request to delete the given course from the DB
        fetch(`/${courseId}/delete/`, { method: "POST" })
            .then((res) => {
                if (res.ok) {
                    // If response was successful (returns code within 200s),
                    // remove the section from the DOM so that we see the deletion
                    // w/o refreshing the page.
                    section.remove();
                }
            }).catch((e) => {
                console.error(e);
            })
    });
}