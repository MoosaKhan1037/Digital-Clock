const clock = document.getElementById("clock");
const date = document.getElementById("date");
const btn = document.getElementById("themeBtn");

function updateClock() {

    const now = new Date();

    let h = now.getHours();
    let m = now.getMinutes();
    let s = now.getSeconds();

    h = String(h).padStart(2, "0");
    m = String(m).padStart(2, "0");
    s = String(s).padStart(2, "0");

    clock.textContent = `${h}:${m}:${s}`;

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    };

    date.textContent = now.toLocaleDateString(undefined, options);

}

updateClock();
setInterval(updateClock, 1000);

btn.addEventListener("click", () => {

    document.body.classList.toggle("light");
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        btn.innerHTML = "🌙 Dark Mode";
    } else {
        btn.innerHTML = "☀️ Light Mode";
    }

});