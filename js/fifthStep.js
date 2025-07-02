 // Wizard control functions
 function closeWizard() {
    window.location.href = 'main.html';
}

function previousStep() {
    // Save data before navigating
    saveClassrooms();
    // Redirect to fourthstep.html
    window.location.href = 'fourthstep.html';
}

function nextStep() {
    if(validateClassrooms()) {
        saveClassrooms();
        // Redirect to sixthstep.html
        window.location.href = 'sixthstep.html';
    }
}

function saveAndContinue() {
    if(validateClassrooms()) {
        saveClassrooms();
        nextStep();
    }
}

function saveClassroomData() {
    if(validateClassrooms()) {
        saveClassrooms();
        alert('Classroom data saved successfully!');
    }
}

function validateClassrooms() {
    // Simple validation - check if at least one classroom is entered
    const classroomName = document.querySelector('#classroomTableBody input[type="text"]').value;
    if(!classroomName) {
        alert('Please enter at least one classroom');
        return false;
    }
    return true;
}

// Classroom functions
function saveClassrooms() {
    const classrooms = [];
    const rows = document.querySelectorAll('#classroomTableBody tr');
    
    rows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const selects = row.querySelectorAll('select');
        classrooms.push({
            name: inputs[0].value,
            short: inputs[1].value,
            count: inputs[2].value,
            timeOff: inputs[3].value,
            type: selects[0].value,
            building: selects[1].value
        });
    });
    
    console.log('Saved classrooms:', classrooms);
    // In a real app, send to server or save to localStorage
}

function addClassroom() {
    const tableBody = document.getElementById('classroomTableBody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td><input type="text" placeholder="New Classroom"></td>
        <td><input type="text" placeholder="Short"></td>
        <td><input type="number" value="1" min="1"></td>
        <td><input type="text" placeholder="Time off"></td>
        <td>
            <select>
                <option>Regular</option>
                <option>Lab</option>
                <option>Special</option>
            </select>
        </td>
        <td>
            <select>
                <option>Main Building</option>
                <option>Science Wing</option>
                <option>Arts Block</option>
            </select>
        </td>
    `;
    tableBody.appendChild(newRow);
}

function editSelectedClassrooms() {
    alert('Edit selected classrooms');
    // In a real app, implement multi-select editing
}

function removeSelectedClassrooms() {
    alert('Remove selected classrooms');
    // In a real app, implement multi-select removal
}

function manageClassroomLessons() {
    alert('Manage classroom lessons');
    // In a real app, open lesson management interface
}

function setClassroomTimeOff() {
    alert('Set classroom time off');
    // In a real app, implement time off scheduling
}

function setClassroomConstraints() {
    alert('Set classroom constraints');
    // In a real app, implement constraint configuration
}

function removeAllClassrooms() {
    if(confirm('Are you sure you want to remove ALL classrooms?')) {
        document.getElementById('classroomTableBody').innerHTML = '';
    }
}

function generateClassrooms() {
    alert('Generate classrooms automatically');
    // In a real app, implement auto-generation logic
}

function importClassrooms() {
    alert('Import classrooms from file');
    // In a real app, implement file import functionality
}

function showHelp(section) {
    alert(`Help for ${section} section`);
    // In a real app, show detailed help information
}

// Initialize the wizard
document.addEventListener('DOMContentLoaded', function() {
    // Wizard shows automatically as requested
});