// script.js

// This is an external JavaScript file.
// We are waiting for the HTML document to fully load before attaching the event listener.

document.addEventListener("DOMContentLoaded", function() {
    
    // Find the button by its ID
    const externalBtn = document.getElementById("external-btn");
    
    // Add a click event listener to it
    externalBtn.addEventListener("click", function() {
        alert("Hello from the external script.js file!");
    });
    
});
