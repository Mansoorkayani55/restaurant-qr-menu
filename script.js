

// =======================
// SEARCH
// =======================

// =======================
// SEARCH & SCROLL
// =======================

// =======================
// SEARCH ON ENTER
// =======================

const search = document.getElementById("search");

search.addEventListener("keydown", function (e) {

    if (e.key !== "Enter") return;

    const value = this.value.toLowerCase().trim();

    if (value === "") return;

    const cards = document.querySelectorAll(".card");

    let found = false;

    cards.forEach(card => {

        const text = card.textContent.toLowerCase();

        if (!found && text.includes(value)) {

            found = true;

            card.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }

    });

    if (!found) {
        alert("No matching item found!");
    }

});

// =======================
// CATEGORY SCROLL
// =======================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Active button
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const target = button.dataset.filter;

        if(target === "all"){

            window.scrollTo({

                top:0,

                behavior:"smooth"

            });

        }

        else{

            const section = document.getElementById(target);

            if(section){

                section.scrollIntoView({

                    behavior:"smooth",

                    block:"start"

                });

            }

        }

    });

});
const topBtn = document.getElementById("topBtn");

const sections = [
    document.querySelector(".hero"),
    document.querySelector(".search-section"),
    document.getElementById("food"),
    document.getElementById("drinks"),
    document.getElementById("sweets")
];

window.addEventListener("scroll", () => {
    topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});

topBtn.addEventListener("click", () => {

    const current = window.scrollY;

    for (let i = sections.length - 1; i >= 0; i--) {

        if (current > sections[i].offsetTop + 50) {

            sections[i].scrollIntoView({
                behavior: "smooth"
            });

            break;
        }

    }

});
git add .
git commit -m "Initial commit"