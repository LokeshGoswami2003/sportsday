function logMessage(message) {
    let consoleDiv = document.getElementById("console");
    consoleDiv.innerHTML += `<p>${message}</p>`;
    consoleDiv.scrollTop = consoleDiv.scrollHeight;
}

function showPopup(winner) {
    let popup = document.getElementById("winnerPopup");
    popup.innerHTML = `<h2>🏆 Congratulations ${winner}! 🏆</h2>`;
    popup.classList.add("show");
    setTimeout(() => popup.classList.remove("show"), 3000);
}

function OpeningCeremony(callback) {
    logMessage("Welcome to the Sports Day Event!");
    let scores = { red: 0, blue: 0, green: 0, yellow: 0 };
    setTimeout(() => {
        logMessage("Opening Ceremony Complete.");
        callback(scores, Race100M);
    }, 1000);
}

function Race100M(scores, callback) {
    logMessage("Race 100M is starting...");
    let times = {
        red: Math.random() * 5 + 10,
        blue: Math.random() * 5 + 10,
        green: Math.random() * 5 + 10,
        yellow: Math.random() * 5 + 10,
    };
    let sorted = Object.entries(times).sort((a, b) => a[1] - b[1]);
    scores[sorted[0][0]] += 50;
    scores[sorted[1][0]] += 25;
    setTimeout(() => {
        logMessage("Race 100M finished. Updated scores: " + JSON.stringify(scores));
        callback(scores, LongJump);
    }, 3000);
}

function LongJump(scores, callback) {
    logMessage("Long Jump is starting...");
    let colors = ["red", "blue", "green", "yellow"];
    let chosenColor = colors[Math.floor(Math.random() * colors.length)];
    scores[chosenColor] += 150;
    setTimeout(() => {
        logMessage(`Long Jump winner: ${chosenColor}. Updated scores: ` + JSON.stringify(scores));
        callback(scores, HighJump);
    }, 2000);
}

function HighJump(scores, callback) {
    logMessage("High Jump is starting...");
    let userInput = prompt("Enter the color that jumped highest (red/blue/green/yellow):");
    if (userInput && scores.hasOwnProperty(userInput.toLowerCase())) {
        scores[userInput.toLowerCase()] += 100;
        logMessage(`${userInput} wins High Jump! Updated scores: ` + JSON.stringify(scores));
    } else {
        logMessage("No valid input received. No points awarded.");
    }
    callback(scores);
}

function AwardCeremony(scores) {
    logMessage("Award Ceremony is starting...");
    let sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    logMessage("Final Scores: " + JSON.stringify(scores));
    let winner = sorted[0][0];
    logMessage(`🏆 1st Place: ${winner} with ${sorted[0][1]} points`);
    showPopup(winner);
}

function startEvent() {
    document.getElementById("console").innerHTML = "";
    OpeningCeremony(Race100M);
}
