// 1. Define the Base URL from your Postman Mock Server
const BASE_URL = 'https://bf366b1c-2526-49b0-95d8-926496e0f5d2.mock.pstmn.io';

// 2. Function to fetch all dogs (Required by assignment)
async function fetchAllDogs() {
    try {
        const response = await fetch(`${BASE_URL}/dogs`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Fetch all dogs error:', error);
        return [];
    }
}

// 3. Function to fetch a single dog by ID (Required by assignment)
async function fetchDogById(id) {
    try {
        const response = await fetch(`${BASE_URL}/dogs/${id}`);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Fetch dog by id error:', error);
        return null;
    }
}

// 4. Utility to get ID from URL (e.g., dog.html?id=2)
function getDogIdFromURL() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

// 5. Utility to format boolean values for display
function formatBoolean(value) {
    if (value === true) return "Yes";
    if (value === false) return "No";
    return "Unknown"; // Handles null values as per requirements
}