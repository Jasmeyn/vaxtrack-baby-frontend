// script.js

// Function to handle the form submission
function handleFormSubmission(event) {
    event.preventDefault();  // Prevents page reload
    const name = document.getElementById('name').value;
    const vaccinationDate = document.getElementById('vaccinationDate').value;
    const vaccineType = document.getElementById('vaccineType').value;

    // Simple validation
    if (!name || !vaccinationDate || !vaccineType) {
        alert('Please fill in all fields.');
        return;
    }

    // Assuming we have a way to store these records
    const record = { name, vaccinationDate, vaccineType };
    console.log('Vaccination Record:', record);

    // Clear form fields
    document.getElementById('vaccinationForm').reset();
}

// Event listener for form submission
const form = document.getElementById('vaccinationForm');
form.addEventListener('submit', handleFormSubmission);

// Function to display records (placeholder function)
function displayRecords(records) {
    const recordsContainer = document.getElementById('records');
    recordsContainer.innerHTML = ''; // Clear existing records

    records.forEach(record => {
        const recordItem = document.createElement('div');
        recordItem.textContent = `${record.name} - ${record.vaccineType} on ${record.vaccinationDate}`;
        recordsContainer.appendChild(recordItem);
    });
}

// Sample data for testing
const sampleRecords = [
    { name: 'John Doe', vaccinationDate: '2026-01-01', vaccineType: 'Type A' },
    { name: 'Jane Smith', vaccinationDate: '2026-02-01', vaccineType: 'Type B' },
];
// For testing purposes, we display sample records immediately
displayRecords(sampleRecords);