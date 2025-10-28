/**
 * Utility function to log messages to the console div
 * @param {string} message - Message to be displayed
 */
function logMessage(message) {
    let consoleDiv = document.getElementById("console");
    consoleDiv.innerHTML += `<p>${message}</p>`;
    consoleDiv.scrollTop = consoleDiv.scrollHeight;
}

/**
 * Display a popup with the winner's announcement
 * @param {string} winner - Color of the winning team
 */
function showPopup(winner) {
    let popup = document.getElementById("winnerPopup");
    popup.innerHTML = `<h2>🏆 Congratulations ${winner}! 🏆</h2>`;
    popup.classList.add("show");
    setTimeout(() => popup.classList.remove("show"), 3000);
}

/**
 * Initialize the sports day event and start the callback chain
 * @param {Function} callback - Next event callback function
 */
function OpeningCeremony(callback) {
    try {
        logMessage("🎉 Welcome to the Sports Day Event! 🎉");
        // Initialize scores for all teams
        const scores = { red: 0, blue: 0, green: 0, yellow: 0 };
        logMessage("Initial Scores: " + JSON.stringify(scores));
        
        // Simulate opening ceremony delay
        setTimeout(() => {
            logMessage("🏁 Opening Ceremony Complete. Let the games begin!");
            callback(scores, Race100M);
        }, 1000);
    } catch (error) {
        logMessage("Error in Opening Ceremony: " + error.message);
    }
}

/**
 * Simulate the 100M race event
 * @param {Object} scores - Current scores of all teams
 * @param {Function} callback - Next event callback function
 */
function Race100M(scores, callback) {
    try {
        logMessage("🏃 Race 100M is starting...");
        logMessage("Previous scores: " + JSON.stringify(scores));
        
        // Generate random times for each team
        const times = {
            red: Math.random() * 5 + 10,
            blue: Math.random() * 5 + 10,
            green: Math.random() * 5 + 10,
            yellow: Math.random() * 5 + 10,
        };
        
        // Sort times to determine winners
        const sorted = Object.entries(times).sort((a, b) => a[1] - b[1]);
        scores[sorted[0][0]] += 50;  // First place: 50 points
        scores[sorted[1][0]] += 25;  // Second place: 25 points
        
        // Display race results
        setTimeout(() => {
            logMessage(`🥇 ${sorted[0][0]} wins Race 100M with ${times[sorted[0][0]].toFixed(2)}s!`);
            logMessage(`🥈 ${sorted[1][0]} takes second place with ${times[sorted[1][0]].toFixed(2)}s!`);
            logMessage("Updated scores: " + JSON.stringify(scores));
            callback(scores, LongJump);
        }, 3000);
    } catch (error) {
        logMessage("Error in Race 100M: " + error.message);
    }
}

/**
 * Simulate the Long Jump event
 * @param {Object} scores - Current scores of all teams
 * @param {Function} callback - Next event callback function
 */
function LongJump(scores, callback) {
    try {
        logMessage("🦘 Long Jump is starting...");
        logMessage("Previous scores: " + JSON.stringify(scores));
        
        // Randomly select winning team
        const colors = ["red", "blue", "green", "yellow"];
        const chosenColor = colors[Math.floor(Math.random() * colors.length)];
        scores[chosenColor] += 150;  // Winner gets 150 points
        
        setTimeout(() => {
            logMessage(`🥇 ${chosenColor} wins Long Jump with an extraordinary leap!`);
            logMessage("Updated scores: " + JSON.stringify(scores));
            callback(scores, HighJump);
        }, 2000);
    } catch (error) {
        logMessage("Error in Long Jump: " + error.message);
    }
}

/**
 * Simulate the High Jump event with user input
 * @param {Object} scores - Current scores of all teams
 * @param {Function} callback - Next event callback function
 */
function HighJump(scores, callback) {
    try {
        logMessage("🏃‍♂️ High Jump is starting...");
        logMessage("Previous scores: " + JSON.stringify(scores));
        
        // Get user input for the winner
        const userInput = prompt("Enter the color that jumped highest (red/blue/green/yellow):");
        
        if (userInput && scores.hasOwnProperty(userInput.toLowerCase())) {
            const color = userInput.toLowerCase();
            scores[color] += 100;  // Winner gets 100 points
            logMessage(`🥇 ${color} wins High Jump with a spectacular performance!`);
            logMessage("Updated scores: " + JSON.stringify(scores));
        } else {
            logMessage("⚠️ No valid input received. No points awarded for High Jump.");
        }
        callback(scores, AwardCeremony);
    } catch (error) {
        logMessage("Error in High Jump: " + error.message);
    }
}

/**
 * Conclude the sports day with the award ceremony
 * @param {Object} scores - Final scores of all teams
 */
function AwardCeremony(scores) {
    try {
        logMessage("🎭 Award Ceremony is starting...");
        
        // Sort teams by scores to determine rankings
        const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
        
        // Announce winners with medals
        logMessage("🎉 Final Rankings 🎉");
        logMessage(`🥇 1st Place: ${sorted[0][0]} with ${sorted[0][1]} points`);
        logMessage(`🥈 2nd Place: ${sorted[1][0]} with ${sorted[1][1]} points`);
        logMessage(`🥉 3rd Place: ${sorted[2][0]} with ${sorted[2][1]} points`);
        logMessage(`4th Place: ${sorted[3][0]} with ${sorted[3][1]} points`);
        
        // Show winner popup
        showPopup(sorted[0][0]);
    } catch (error) {
        logMessage("Error in Award Ceremony: " + error.message);
    }
}

/**
 * Start the sports day event
 */
function startEvent() {
    try {
        document.getElementById("console").innerHTML = "";
        // Start the event chain with Opening Ceremony
        OpeningCeremony((scores) => Race100M(scores, LongJump));
    } catch (error) {
        logMessage("Error starting event: " + error.message);
    }
}
