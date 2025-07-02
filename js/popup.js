// Open Popup
function openPopup() {
    // Show the popup
    document.getElementById("popupForm").style.display = "flex";
    
    // If you want to navigate to secondstep.html immediately when opening:
    // window.location.href = 'secondstep.html';
}

function closePopup() {
    // Navigate to main.html
    window.location.href = 'main.html';
    // Hide the popup
    document.getElementById("popupForm").style.display = "none";
    
}

// Save Data
function saveData() {
    const schoolName = document.getElementById('schoolName').value;
    const registrationName = document.getElementById('registrationName').value;
    const periodsPerDay = document.getElementById('periodsPerDay').value;
    const numberOfDays = document.getElementById('numberOfDays').value;
    const weekend = document.getElementById('weekend').value;
    const multiTerm = document.getElementById('multiTerm').checked;

    if (schoolName === "") {
        alert("Please enter School Name");
        return;
    }

    // You can send this data to your backend or store it
    console.log({
        schoolName,
        registrationName,
        periodsPerDay,
        numberOfDays,
        weekend,
        multiTerm
    });

    alert("Data Saved Successfully!");
    window.location.href = 'secondstep.html';
}