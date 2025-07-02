 // Wizard control functions
 function closeWizard() {
    window.location.href = 'main.html';
}

function previousStep() {
    // Save data before navigating
    saveTeachers();
    // Redirect to fifthstep.html (classroom wizard)
    window.location.href = 'fithStep.html';
}

function nextStep() {
    if(validateTeachers()) {
        saveTeachers();
        // Redirect to seventhstep.html (final step)
        window.location.href = 'seventhstep.html';
    }
}

function saveAndContinue() {
    if(validateTeachers()) {
        saveTeachers();
        nextStep();
    }
}

function saveTeacherData() {
    if(validateTeachers()) {
        saveTeachers();
        alert('Teacher data saved successfully!');
    }
}

function validateTeachers() {
    // Simple validation - check if at least one teacher is entered
    const teacherName = document.querySelector('#teacherTableBody input[type="text"]').value;
    if(!teacherName) {
        alert('Please enter at least one teacher');
        return false;
    }
    return true;
}

// Teacher functions
function saveTeachers() {
    const teachers = [];
    const rows = document.querySelectorAll('#teacherTableBody tr');
    
    rows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const select = row.querySelector('select');
        teachers.push({
            name: inputs[0].value,
            short: inputs[1].value,
            count: inputs[2].value,
            timeOff: inputs[3].value,
            classTeacher: select.value,
            approbation: inputs[4].value,
            maxim: inputs[5].value
        });
    });
    
    console.log('Saved teachers:', teachers);
    // In a real app, send to server or save to localStorage
}

function addTeacher() {
    const tableBody = document.getElementById('teacherTableBody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td><input type="text" placeholder="Teacher Name"></td>
        <td><input type="text" placeholder="Short"></td>
        <td><input type="number" value="1" min="1"></td>
        <td><input type="text" placeholder="Time off"></td>
        <td><select><option>Yes</option><option>No</option></select></td>
        <td><input type="text" placeholder="Approbation"></td>
        <td><input type="number" value="1" min="1"></td>
    `;
    tableBody.appendChild(newRow);
}

function editSelectedTeachers() {
    alert('Edit selected teachers');
    // In a real app, implement multi-select editing
}

function removeSelectedTeachers() {
    alert('Remove selected teachers');
    // In a real app, implement multi-select removal
}

function manageTeacherLessons() {
    alert('Manage teacher lessons');
    // In a real app, open lesson management interface
}

function setTeacherTimeOff() {
    alert('Set teacher time off');
    // In a real app, implement time off scheduling
}

function setTeacherConstraints() {
    alert('Set teacher constraints');
    // In a real app, implement constraint configuration
}

function importTeachers() {
    alert('Import teachers from file');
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