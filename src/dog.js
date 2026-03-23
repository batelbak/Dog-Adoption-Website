document.addEventListener('DOMContentLoaded', async () => {
    // Get the dog ID from the URL using the function we built in script.js [cite: 351]
    const dogId = parseInt(getDogIdFromURL());
    const dogs = await fetchAllDogs(); // Fetch all dogs to handle navigation and total count
    const dog = dogs[dogId];

    if (!dog) {
        console.error("Dog not found");
        return;
    }

    // Populate data into the HTML elements [cite: 310-318]
    document.getElementById('dog-name-heading').textContent = `${dog.name} Details`;
    document.getElementById('dog-image').src = dog.first_image_url;
    document.getElementById('dog-breed').textContent = dog.breed;
    document.getElementById('dog-age').textContent = dog.age;
    document.getElementById('dog-sex').textContent = dog.sex;

    // Use formatBoolean from script.js for friendly display
    document.getElementById('dog-house-trained').textContent = formatBoolean(dog.house_trained);
    document.getElementById('dog-vaccinated').textContent = formatBoolean(dog.vaccinated);
    document.getElementById('dog-story').textContent = dog.story;

    // Set up the Adopt Me link [cite: 319]
    document.getElementById('adopt-link').href = `adopt.html?id=${dogId}`;

    // Handle Navigation Buttons [cite: 319, 320]
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    // Prev Button logic
    if (dogId > 0) {
        prevBtn.onclick = () => window.location.href = `dog.html?id=${dogId - 1}`;
    } else {
        prevBtn.style.display = 'none'; // Hide if it's the first dog
    }

    // Next Button logic
    if (dogId < dogs.length - 1) {
        nextBtn.onclick = () => window.location.href = `dog.html?id=${dogId + 1}`;
    } else {
        nextBtn.style.display = 'none'; // Hide if it's the last dog
    }
});