// ===========================
// Sidebar Toggle
// ===========================

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("show");
});

// ===========================
// Greeting Message
// ===========================

const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
    greeting.innerHTML = "🌞 Good Morning, Saman!";
}
else if (hour < 17) {
    greeting.innerHTML = "☀️ Good Afternoon, Saman!";
}
else {
    greeting.innerHTML = "🌙 Good Evening, Saman!";
}

// ===========================
// Live Date
// ===========================

const date = document.getElementById("date");

const today = new Date();

const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
};

date.innerHTML = today.toLocaleDateString("en-US", options);

// ===========================
// Dashboard Cards Animation
// ===========================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px)";
        card.style.transition = "0.3s ease";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0)";
    });

});

// ===========================
// Sidebar Active Menu
// ===========================

const menuItems = document.querySelectorAll(".menu li");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(link => {
            link.classList.remove("active");
        });

        item.classList.add("active");

    });

});

// ===========================
// Table Row Hover
// ===========================

const rows = document.querySelectorAll("table tr");

rows.forEach((row, index) => {

    if(index > 0){

        row.addEventListener("mouseenter", () => {
            row.style.background = "#eef4ff";
        });

        row.addEventListener("mouseleave", () => {
            row.style.background = "";
        });

    }

});

// ===========================
// Counter Animation
// ===========================

const numbers = document.querySelectorAll(".card h2");

numbers.forEach(number => {

    let target = parseInt(number.innerText.replace(/[^0-9]/g, ""));

    let count = 0;

    let speed = target / 80;

    const updateCounter = () => {

        if(count < target){

            count += speed;

            number.innerText = Math.floor(count);

            requestAnimationFrame(updateCounter);

        }

        else{

            number.innerText = number.getAttribute("data-value") || number.innerText;

        }

    };

    updateCounter();

});

// ===========================
// Progress Bars Animation
// ===========================

window.addEventListener("load", () => {

    const bars = document.querySelectorAll(".progress-fill");

    bars.forEach(bar => {

        bar.style.width = "0";

        setTimeout(() => {

            if(bar.classList.contains("second")){
                bar.style.width = "90%";
            }else{
                bar.style.width = "75%";
            }

        },500);

    });

});

// ===========================
// Notification
// ===========================

const notify = document.querySelector(".notification");

notify.addEventListener("click", () => {

    alert("🔔 You have 3 new notifications.");

});

// ===========================
// Search Box
// ===========================

const search = document.querySelector(".search-box input");

search.addEventListener("keyup", () => {

    console.log("Searching:", search.value);

});

// ===========================
// Welcome Message
// ===========================

console.log("CRM Dashboard Loaded Successfully 🚀");
const salesChart = new Chart(
document.getElementById("salesChart"),
{
type:"bar",

data:{

labels:["Jan","Feb","Mar","Apr","May","Jun"],

datasets:[{

label:"Sales",

data:[12,19,10,15,25,22],

backgroundColor:[
"#2563eb",
"#3b82f6",
"#60a5fa",
"#1d4ed8",
"#2563eb",
"#60a5fa"
]

}]

},

options:{

responsive:true,
plugins:{
legend:{
display:false
}
}

}

});
const customerChart = new Chart(
document.getElementById("customerChart"),
{

type:"pie",

data:{

labels:["New","Active","Inactive"],

datasets:[{

data:[45,35,20],

backgroundColor:[

"#2563eb",
"#16a34a",
"#f59e0b"

]

}]

},

options:{

responsive:true

}

});