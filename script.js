// ─────────────────────────────────────────────
//  FEATURE 1: Grade Calculator
//  Skills: querySelector, addEventListener, .value, if/else chain
// ─────────────────────────────────────────────


const scoreInput = document.querySelector("#scoreInput");
const gradeBtn = document.querySelector("#gradeBtn");
const gradeOutput = document.querySelector("#gradeOutput");

gradeBtn.addEventListener("click", () => {
    const score = Number(scoreInput.value)
    if (score >= 90) gradeOutput.textContent = "🅰️ A — Excellent!";
    else if (score >= 80) gradeOutput.textContent = "🅱️ B — Great job!"
    else if (score >= 70) gradeOutput.textContent = "©️ C — Not bad!"
    else if (score >= 60) gradeOutput.textContent = "📝 D — Needs improvement"
    else gradeOutput.textContent = "❌ F — Let's study more";
    gradeOutput.classList.add("active");
})


// ─────────────────────────────────────────────
//  FEATURE 2: Ticket Pricer
//  Skills: comparison operators, logical operators (&&), if/else
// ─────────────────────────────────────────────

const ageInput = document.querySelector("#ageInput");
const weekendSelect = document.querySelector("#weekendSelect");
const ticketBtn = document.querySelector("#ticketBtn");
const ticketOutput = document.querySelector("#ticketOutput");

ticketBtn.addEventListener("click", () => {
    const age = Number(ageInput.value);
    const weekend = weekendSelect.value;
    const isWeekend = weekend === "yes";
    if (age < 0 || age > 120) ticketOutput.textContent = "⚠️ Please enter a valid age";
    else if (age <= 5) ticketOutput.textContent = "🎈 Free! Kids 5 and under are free";
    else if (age <= 12) {
        if (isWeekend) ticketOutput.textContent = "🎟️ Child Weekend: $8.00";
        else ticketOutput.textContent = "🎟️ Child Weekday: $5.00";
    } else if (age >= 65) ticketOutput.textContent = "👴 Senior Discount: $6.00";
    else {
        if (isWeekend) ticketOutput.textContent = "🎟️ Adult Weekend: $15.00";
        else ticketOutput.textContent = "🎟️ Adult Weekday: $10.00"
    }
    ticketOutput.classList.add("active");

})


// ─────────────────────────────────────────────
//  FEATURE 3: Day Planner
//  Skills: switch statement
// ─────────────────────────────────────────────

const daySelect = document.querySelector("#daySelect");
const dayBtn = document.querySelector("#dayBtn");
const dayOutput = document.querySelector("#dayOutput");

dayBtn.addEventListener("click", () => {
    const day = daySelect.value;
    switch (day) {
        case "monday" :
            dayOutput.textContent = "💪 Chest day — hit the gym!";
            break;
        case "tuesday" :
            dayOutput.textContent = "📚 Study session — review your notes";
            break;
        case "wednesday" :
            dayOutput.textContent = "🎮 Hump day — game night!";
            break;
        case "thursday" :
            dayOutput.textContent = "💻 Code day — work on a project";
            break;
        case "friday" :
            dayOutput.textContent = "🎉 TGIF — movie night!";
            break;
        case "saturday" :
            dayOutput.textContent = "🏀 Weekend vibes — play some sports";
            break;
        case "sunday" :
            dayOutput.textContent = "😴 Rest day — recharge for the week";
            break;
        default:
            dayOutput.textContent = "🤔 Pick a day first!";
    }
    dayOutput.classList.add("active");
})


// ─────────────────────────────────────────────
//  FEATURE 4 (BONUS): Temperature Advisor
//  Skills: if/else + logical operators (&&)
// ─────────────────────────────────────────────

const tempInput = document.querySelector("#tempInput");
const rainSelect = document.querySelector("#rainSelect");
const tempBtn = document.querySelector("#tempBtn");
const tempOutput = document.querySelector("#tempOutput");

tempBtn.addEventListener("click", () => {
    const temp = Number(tempInput.value);
    const rain = rainSelect.value;
    const isRaining = rain === "yes";
    if (temp >= 85 && isRaining) tempOutput.textContent = "🌧️ Hot & rainy — umbrella + light clothes";
    else if (temp >= 85) tempOutput.textContent = "☀️ It's hot — shorts, sunscreen, stay hydrated!";
    else if (temp >= 60 && isRaining) tempOutput.textContent = "🌂 Mild & rainy — bring a jacket and umbrella";
    else if (temp >= 60) tempOutput.textContent = "😎 Perfect weather — t-shirt and jeans!";
    else if (temp >= 32 && isRaining) tempOutput.textContent = "🥶 Cold & rainy — heavy coat and umbrella!";
    else if (temp >= 32) tempOutput.textContent = "🧥 It's chilly — wear a warm coat";
    else ticketOutput.textContent = "❄️ Freezing! Bundle up — hat, gloves, heavy coat";
    tempOutput.classList.add("active");
})