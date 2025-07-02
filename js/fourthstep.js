  // Wizard control functions
  function closeWizard() {
    window.location.href = 'main.html';
}

function previousStep() {
    // Save data before navigating
    saveClasses();
    // Redirect to secondstep.html
    window.location.href = 'thirdstep.html';
}


function saveData() {
    if(validateSubjects()) {
        saveSubjects();
        // Redirect to fourthstep.html
        window.location.href = 'fourthstep.html';
    }
}

function nextStep() {
    if(validateClasses()) {
        saveClasses();
        alert('Proceeding to next step (Step 5)');
        closeWizard();
        // In a real app, you would open the next wizard step here
    }
}

function validateClasses() {
    // Simple validation - check if at least one class is entered
    const className = document.querySelector('#classTableBody input[type="text"]').value;
    if(!className) {
        alert('Please enter at least one class');
        return false;
    }
    return true;
}

// Class functions
function saveClasses() {
    const classes = [];
    const rows = document.querySelectorAll('#classTableBody tr');
    
    rows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const select = row.querySelector('select');
        classes.push({
            name: inputs[0].value,
            short: inputs[1].value,
            cValue: inputs[2].value,
            timeOff: inputs[3].value,
            allowArr: select.value,
            preparation: inputs[4].value,
            group: inputs[5].value,
            lunch: inputs[6].value
        });
    });
    
    console.log('Saved classes:', classes);
    // In a real app, send to server or save to localStorage
}

function addClass() {
    const tableBody = document.getElementById('classTableBody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td><input type="text" placeholder="New Class"></td>
        <td><input type="text" placeholder="Short"></td>
        <td><input type="text" placeholder="..."></td>
        <td><input type="text" placeholder="Time off"></td>
        <td><select><option>Yes</option><option>No</option></select></td>
        <td><input type="text" placeholder="Preparation"></td>
        <td><input type="text" placeholder="Group"></td>
        <td><input type="text" placeholder="Lunch time"></td>
    `;
    tableBody.appendChild(newRow);
}

function editSelectedClasses() {
    alert('Edit selected classes');
    // In a real app, implement multi-select editing
}

function removeSelectedClasses() {
    alert('Remove selected classes');
    // In a real app, implement multi-select removal
}

function manageClassLessons() {
    alert('Manage class lessons');
    // In a real app, open lesson management interface
}

function setClassTimeOff() {
    alert('Set class time off');
    // In a real app, implement time off scheduling
}

function setClassConstraints() {
    alert('Set class constraints');
    // In a real app, implement constraint configuration
}

// Initialize the wizard
document.addEventListener('DOMContentLoaded', function() {
    // Wizard shows automatically as requested
});