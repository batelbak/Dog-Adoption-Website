document.addEventListener('DOMContentLoaded', async () => {
    const dogId = getDogIdFromURL();
    const dogs = await fetchAllDogs();
    const dog = dogs[dogId];

    if (dog) {
        // Update the heading with the dog's name
        document.getElementById('adopt-heading').textContent = `Adopt ${dog.name}`;
        // Update the back link
        document.getElementById('back-to-dog').href = `dog.html?id=${dogId}`;
    }

    const form = document.getElementById('adoption-form');
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent actual page reload

        // Get user name for the next page
        const firstName = document.getElementById('first-name').value;
        const lastName = document.getElementById('last-name').value;

        // Requirement: Redirect to thankyou.html with name and dogName in URL
        const targetUrl = `thankyou.html?firstName=${encodeURIComponent(firstName)}&lastName=${encodeURIComponent(lastName)}&dogName=${encodeURIComponent(dog.name)}`;

        window.location.href = targetUrl;
    });
});