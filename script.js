const form = document.querySelector("form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const errorMsg = document.getElementById("error-msg");

errorMsg.style.color = "red";


async function fetchProjects() {

    const projectsContainer = document.querySelector(".projects");

    try {

        const response = await fetch(
            "https://api.github.com/users/samirkshaw/repos"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch repositories.");
        }

        const rawData = await response.json();

        const projects = rawData.map(function (repo) {
            return {
                name: repo.name,
                description: repo.description,
                url: repo.html_url
            };
        });

        projects.forEach(function (project) {

            const article = document.createElement("article");

            const title = document.createElement("h3");
            title.textContent = project.name;

            const description = document.createElement("p");
            description.textContent =
                project.description || "No description available.";

            article.appendChild(title);
            article.appendChild(description);

            projectsContainer.appendChild(article);
        });

    } catch (error) {

        console.error("Error fetching GitHub repositories:", error);

    }
}


form.addEventListener("submit", function (event) {

    event.preventDefault();

    if (nameInput.value.trim() === "") {
        errorMsg.textContent = "Name is required.";
        return;
    }

    if (emailInput.value.trim() === "") {
        errorMsg.textContent = "Email is required.";
        return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailInput.value.trim())) {
        errorMsg.textContent = "Please enter a valid email.";
        return;
    }

    if (messageInput.value.trim() === "") {
        errorMsg.textContent = "Message is required.";
        return;
    }

    errorMsg.textContent = "";
    console.log("Form submitted");

});


fetchProjects();