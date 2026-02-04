function welcomeMessage() {
    let userName = prompt("Please enter your name:");
    userName = userName.trim();
    let userEmail = prompt("Please enter your email:");
    userEmail = userEmail.trim();

    if (userName.length < 3) {
        alert("Error Name must be at least 3 characters!");
    }
    else if (!userEmail.includes("@")) {
        alert ("Error: Invalid email! Please include '@'.");
    }
    else {
        alert("Welecom " + userName + "! Your Email is " + userEmail);
    }
}