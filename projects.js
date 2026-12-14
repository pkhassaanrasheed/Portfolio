const projects = [
    {
        title: "Developer Portfolio",
        description: "A personal portfolio website built with HTML and CSS to show my skills and information.",
        image: "assests/hero-img.png",
        tags: ["HTML", "CSS", "JavaScript"],
        liveUrl: "#home",
        sourceUrl: "https://github.com/pkhassaanrasheed"
    },
    {
        title: "Developer Portfolio",
        description: "A personal portfolio website built with HTML and CSS to show my skills and information.",
        image: "assests/hero-img.png",
        tags: ["HTML", "CSS", "JavaScript"],
        liveUrl: "#home",
        sourceUrl: "https://github.com/pkhassaanrasheed"
    },

    // Add a new project by copying the object above and changing its values.
];

const projectsGrid = document.getElementById("projectsGrid");

projects.forEach(function (project) {
    const card = document.createElement("article");
    card.className = "project-card";

    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.title;

    const content = document.createElement("div");
    content.className = "project-content";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.className = "project-tags";

    project.tags.forEach(function (tagName) {
        const tag = document.createElement("span");
        tag.textContent = tagName;
        tags.appendChild(tag);
    });

    const links = document.createElement("div");
    links.className = "project-links";

    if (project.liveUrl) {
        const liveLink = document.createElement("a");
        liveLink.href = project.liveUrl;
        liveLink.textContent = "Live Preview";
        links.appendChild(liveLink);
    }

    if (project.sourceUrl) {
        const sourceLink = document.createElement("a");
        sourceLink.href = project.sourceUrl;
        sourceLink.textContent = "Source Code";
        sourceLink.target = "_blank";
        sourceLink.rel = "noopener noreferrer";
        links.appendChild(sourceLink);
    }

    content.appendChild(title);
    content.appendChild(description);
    content.appendChild(tags);
    content.appendChild(links);

    card.appendChild(image);
    card.appendChild(content);
    projectsGrid.appendChild(card);
});
