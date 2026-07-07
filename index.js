function formatDeveloperData() {
    let inputStr = document.getElementById("rawInput").value;
    let outputBox = document.getElementById("outputCode");

    try {
        // This parses the crushed string, then expands it with clean 4-space indentations
        let parsedObj = JSON.parse(inputStr);
        outputBox.innerText = JSON.stringify(parsedObj, null, 4);
        outputBox.style.color = "#00ff00"; // Turns green if the code is perfectly fixed!
    } catch (error) {
        // If there is a missing comma or bracket, this catches it and highlights the bug
        outputBox.innerText = "CRITICAL SYNTAX ERROR: " + error.message;
        outputBox.style.color = "#ff0000"; // Turns red to warn the developer
    }
}
