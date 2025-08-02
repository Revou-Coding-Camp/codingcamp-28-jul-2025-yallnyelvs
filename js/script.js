// This function is called when the user clicks the "Send Message" button
welcomeMessage();

// This function validates the form input and displays a message if the form is empty
function validateForm() {
    // Get the input element by its ID and check if its value is empty
    const nameInput = document.getElementById('name-input');

    // If the input value is empty, alert the user
    if (nameInput.value === '') {
        // Display an alert message if the form is empty
        alert('Form cannot be empty!');
    } else {
        // If the input value is not empty, display a success message
        const result = document.getElementById('result-form');
        // Set the text content of the result element to a success message
        result.textContent = `Hello ${nameInput.value}, your form has been submitted successfully!`;
    }
}

// This function displays a welcome message with the user's name
function welcomeMessage() {
    // Prompt the user for their name and display it in the welcome message
    const popup = prompt('Please enter your name:');

    // If the user cancels the prompt, popup will be null
    if (popup) {
        // Get the welcome element by its ID and set its text content
        const welcomeElement = document.getElementById('welcome-speech');

        // Set the text content of the welcome element to the user's name
        welcomeElement.textContent = popup;
    }
}