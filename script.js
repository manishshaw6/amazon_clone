const searchInput = document.querySelector(".searchinput");
const searchIcon = document.getElementById("searchicon");

searchIcon.onclick = () => {
    if (searchInput.value.trim() === "") {
        alert("Please enter something to search");
    } else {
        alert("Searching for: " + searchInput.value);
    }
};
let cartCount = 0;
const cartText = document.querySelector(".cart");
const cartBox = document.querySelector(".navcart");

cartBox.onclick = () => {
    cartCount++;
    cartText.innerText = `Cart (${cartCount})`;
};
document.querySelector(".footpanel1").onclick = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};
document.querySelectorAll(".seemore").forEach(btn => {
    btn.onclick = () => {
        alert("More products coming soon!");
    };
});
const menuIcon = document.querySelector(".menuicon");
const panelMenu = document.querySelector(".panelmenu");

menuIcon.onclick = () => {
    panelMenu.classList.toggle("show");
};
