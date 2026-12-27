// Wait for the page to load (by Prashant)
// Ensures the login form is ready before running any code
document.addEventListener('DOMContentLoaded', () => {
    // Grab the login form and error message (by Prashant)
    // Connects JavaScript to the HTML form and error display
    const loginForm = document.getElementById('login-form'); // The login form
    const loginError = document.getElementById('login-error'); // The error message area

    // Handle form submission (by Prashant)
    // Runs when the user submits the login form
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Stops the form from reloading the page
        
        // Get username and password (by Prashant)
        // Grabs what the user typed in the input fields
        const username = document.getElementById('username').value; // Username input
        const password = document.getElementById('password').value; // Password input
        
        // Check if credentials are correct (by Prashant)
        // Verifies if username is "aapuser" and password is "aap123"
        if (username === "aapuser" && password === "aap123") {
            // Save login status (by Prashant)
            // Stores that the user is logged in using sessionStorage (temporary browser storage)
            sessionStorage.setItem('isLoggedIn', 'true');
            // Go to the music player (by Prashant)
            // Sends the user to the main player page
            window.location.href = "index.html";
        } else {
            // Show error for wrong credentials (by Prashant)
            // Displays an error if username or password is incorrect
            loginError.textContent = "Invalid username or password"; // Sets error message
            loginError.style.display = "block"; // Shows the error
        }
    });
});