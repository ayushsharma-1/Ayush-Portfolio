document.addEventListener("DOMContentLoaded", function() {
    const filterTags = document.querySelectorAll(".filter-tag");
    const projectCards = document.querySelectorAll(".project-card");

    const toSortableValue = (value) => {
        if (!value) {
            return -1;
        }

        const normalized = value.replaceAll(/\D/g, "");
        return normalized ? Number.parseInt(normalized, 10) : -1;
    };

    const sortTimeline = (timelineSelector, itemSelector) => {
        const timeline = document.querySelector(timelineSelector);
        if (!timeline) {
            return;
        }

        const items = Array.from(timeline.querySelectorAll(itemSelector));
        items.sort((a, b) => {
            const aStart = toSortableValue(a.dataset.start);
            const bStart = toSortableValue(b.dataset.start);

            if (aStart !== bStart) {
                return bStart - aStart;
            }

            const aEnd = toSortableValue(a.dataset.end);
            const bEnd = toSortableValue(b.dataset.end);
            return bEnd - aEnd;
        });

        items.forEach((item) => timeline.appendChild(item));
    };
    
    filterTags.forEach(tag => {
        tag.addEventListener("click", function() {
            filterTags.forEach(t => t.classList.remove("active"));
            this.classList.add("active");
            this.blur(); // Remove outline after click
            
            const filter = this.dataset.filter;
            
            projectCards.forEach(card => {
                if (filter === "all" || card.dataset.category === filter) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    sortTimeline(".experience-timeline", ".timeline-item");
    sortTimeline(".education-timeline", ".education-item");

    const skillCards = document.querySelectorAll("[data-tilt-skill]");
    skillCards.forEach((card) => {
        card.addEventListener("mousemove", (event) => {
            const rect = card.getBoundingClientRect();
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY = ((x - centerX) / centerX) * 4;
            const rotateX = ((centerY - y) / centerY) * 4;

            card.style.setProperty("--mx", `${(x / rect.width) * 100}%`);
            card.style.setProperty("--my", `${(y / rect.height) * 100}%`);
            card.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
            card.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
        });

        card.addEventListener("mouseleave", () => {
            card.style.setProperty("--rx", "0deg");
            card.style.setProperty("--ry", "0deg");
            card.style.setProperty("--mx", "50%");
            card.style.setProperty("--my", "50%");
        });
    });
});
function showNotification(message) {
    alert(message);
}
