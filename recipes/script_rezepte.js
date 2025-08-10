document.addEventListener("DOMContentLoaded", function() {
    const urlParams = new URLSearchParams(window.location.search);
    const filter = urlParams.get('filterrecipe');

    if (filter) {
        updateNavBar(filter); // Aktualisiere die Navigation auf der Unterseite
    }
    });

    function updateNavBar(category) {
        // Entferne vorherige Markierungen
        const activeLinks = document.querySelectorAll(".navigationbar a.activenav, .navigationbar .parent-activenav");
        activeLinks.forEach(link => {
            link.classList.remove("activenav");
            link.classList.remove("parent-activenav");
        });

        // Markiere die neuen Elemente basierend auf dem Filter
        const navLinks = document.querySelectorAll(".navigationbar a");
        navLinks.forEach(link => {
            if (link.href.includes(category)) {
                link.classList.add("activenav"); // Markiert das passende Element

                // Markiere alle übergeordneten Kategorien (z.B. Hauptspeisen)
                let parentLi = link.closest('.parent');
                while (parentLi) {
                    parentLi.classList.add("parent-activenav");
                    const parentLink = parentLi.querySelector('a');
                    if (parentLink) {
                        parentLink.classList.add("activenav");
                    }
                    parentLi = parentLi.closest('.parent').parentElement.closest('.parent');
                }
            }
        });
    }