const pages = document.querySelectorAll(".page");
const nextButtons = document.querySelectorAll(".next");
const backButtons = document.querySelectorAll(".back");

const currentPage = document.getElementById("current");

let pageIndex = 0;

function showPage(index) {
    pages.forEach((page) => {
        page.classList.remove("active");
    });

    pages[index].classList.add("active");

    if (currentPage) {
        currentPage.textContent = index + 1;
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

nextButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (pageIndex < pages.length - 1) {
            pageIndex++;
            showPage(pageIndex);
        }
    });
});

backButtons.forEach((button) => {
    button.addEventListener("click", () => {
        if (pageIndex > 0) {
            pageIndex--;
            showPage(pageIndex);
        }
    });
});

showPage(pageIndex);