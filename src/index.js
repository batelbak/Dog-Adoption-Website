document.addEventListener('DOMContentLoaded', async () => {
    try {
        // Use the function from script.js to fetch all dog data from the API
        const dogs = await fetchAllDogs();

        // Select all the static dog card elements existing in the HTML
        const cardElements = document.querySelectorAll('.dog-card');

        // Loop through the card elements and populate them with data based on their index
        cardElements.forEach((card, index) => {
            // Check if a dog exists at this index in the data array
            if (dogs[index]) {

                const dog = dogs[index];

                // Update the dog's image
                const img = card.querySelector('img');
                img.src = dog.first_image_url;
                img.alt = dog.name;

                // Update the dog's name heading
                const nameTag = card.querySelector('h2');
                nameTag.textContent = dog.name;

                // Update the link with the dog's index as the ID in the URL
                const link = card.querySelector('a');
                link.href = `dog.html?id=${index}`;
                link.textContent = "More Info";
            }
        });
    } catch (error) {
        // Log an error message if the data fails to load
        console.error("Error loading dogs:", error);
    }
});