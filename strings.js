// Wait for page to load
window.onload = function ()
{
    // Run code when form is submitted
    document.getElementById("userForm").onsubmit = function(event)
    {
        // Stop page refresh
        event.preventDefault();

        // Run validation function
        validateInput();
    };
};

// Function to validate inputs
function validateInput()
{
    // Get first name
    let firstName =
    document.getElementById("firstName").value;

    // Get last name
    let lastName =
    document.getElementById("lastName").value;

    // Get zip code
    let zipCode =
    document.getElementById("zipCode").value;

    // Combine first and last name
    let fullName =
    firstName + " " + lastName;

    // Check if full name is too long
    if(fullName.length > 20)
    {
        // Show warning message
        document.getElementById("validationMessage").innerHTML =
        "Full name must be 20 characters or less.";

        // Clear secret message
        document.getElementById("secretMessage").innerHTML =
        "";

        // Stop function
        return;
    }

    // Check zip code length and numbers
    if(zipCode.length != 5 || isNaN(zipCode))
    {
        // Show warning
        document.getElementById("validationMessage").innerHTML =
        "Zip code must be 5 digits.";

        // Clear secret message
        document.getElementById("secretMessage").innerHTML =
        "";

        // Stop function
        return;
    }

    // Clear warning message
    document.getElementById("validationMessage").innerHTML =
    "";

    // Show secret message
    document.getElementById("secretMessage").innerHTML =
    "Access granted " + fullName +
    ". Secret message: You made it into the system :D ";
}