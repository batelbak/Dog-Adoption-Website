document.addEventListener('DOMContentLoaded', () => {
    // Get parameters from the URL
    const params = new URLSearchParams(window.location.search);
    const firstName = params.get('firstName');
    const lastName = params.get('lastName');
    const dogName = params.get('dogName');

    // Select the message element
    const messageElement = document.getElementById('thank-you-message');

    // Build the personalized message
    if (firstName && lastName && dogName) {
        messageElement.textContent = `Thank you, ${firstName} ${lastName}! Your application to adopt ${dogName} has been received. We will contact you soon!`;
    } else {
        // Fallback message if something went wrong with the URL params
        messageElement.textContent = `Thank you for your interest in adoption! We have received your application.`;
    }
});