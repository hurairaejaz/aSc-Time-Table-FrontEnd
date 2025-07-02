// Wizard control functions
function closeWizard() {
    // Redirect to main.html when closing
    window.location.href = 'main.html';
}

function previousStep() {
    // Save data before navigating
    saveSubjects();
    // Redirect to secondstep.html
    window.location.href = 'secondstep.html';
}

function nextStep() {
    if(validateSubjects()) {
        saveSubjects();
        // Redirect to fourthstep.html
        window.location.href = 'fourthstep.html';
    }
}

function saveData() {
    if(validateSubjects()) {
        saveSubjects();
        alert('Subjects saved successfully!');
    }
}

function validateSubjects() {
    // Simple validation - check if at least one subject is entered
    const subjectName = document.querySelector('#subjectTableBody input[type="text"]').value;
    if(!subjectName) {
        alert('Please enter at least one subject');
        return false;
    }
    return true;
}

// Subject functions
function saveSubjects() {
    const subjects = [];
    const rows = document.querySelectorAll('#subjectTableBody tr');
    
    rows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        const select = row.querySelector('select');
        subjects.push({
            name: inputs[0].value,
            short: inputs[1].value,
            count: inputs[2].value,
            timeOff: inputs[3].value,
            distribution: select.value,
            homework: inputs[4].value,
            maxPerDay: inputs[5].value
        });
    });
    
    console.log('Saved subjects:', subjects);
    // In a real app, send to server or save to localStorage
}

function addSubject() {
    const tableBody = document.getElementById('subjectTableBody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
        <td><input type="text" placeholder="New Subject"></td>
        <td><input type="text" placeholder="SHORT"></td>
        <td><input type="number" value="1" min="1"></td>
        <td><input type="text" placeholder="Time off"></td>
        <td><select><option>Evenly</option><option>Block</option></select></td>
        <td><input type="number" value="1" min="0"></td>
        <td><input type="number" value="1" min="1"></td>
        <td>
            <button class="asc-btn asc-btn-outline btn-edit" onclick="editSubject(${tableBody.children.length})">
                <i class="fas fa-edit"></i> Edit
            </button>
            <button class="asc-btn asc-btn-outline btn-remove" onclick="removeSubject(${tableBody.children.length})">
                <i class="fas fa-trash"></i> Remove
            </button>
        </td>
    `;
    tableBody.appendChild(newRow);
}

function editSubject(index) {
    const row = document.getElementById('subjectTableBody').children[index];
    const inputs = row.querySelectorAll('input');
    const select = row.querySelector('select');
    
    // In a real app, you might open a detailed edit modal here
    alert(`Editing subject: ${inputs[0].value}`);
}

function removeSubject(index) {
    if(confirm('Are you sure you want to remove this subject?')) {
        document.getElementById('subjectTableBody').children[index].remove();
    }
}

function importSubjects() {
    alert('Import subjects from file');
    // In a real app, implement file import functionality
}

function showHelp(section) {
    alert(`Help for ${section} section`);
    // In a real app, show detailed help information
}

function editSelectedSubjects() {
    alert('Edit selected subjects');
    // In a real app, implement multi-select editing
}

function removeSelectedSubjects() {
    alert('Remove selected subjects');
    // In a real app, implement multi-select removal
}

function manageLessons() {
    alert('Manage lessons');
    // In a real app, open lesson management interface
}

function setTimeOff() {
    alert('Set time off');
    // In a real app, implement time off scheduling
}

function setConstraints() {
    alert('Set constraints');
    // In a real app, implement constraint configuration
}

// Initialize the wizard and set up event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Set up navigation button event listeners
    document.querySelector('.btn-previous').addEventListener('click', previousStep);
    document.querySelector('.btn-next').addEventListener('click', nextStep);
    document.querySelector('.btn-close').addEventListener('click', closeWizard);
    document.querySelector('.btn-save').addEventListener('click', saveData);
    
    // Set up other button event listeners
    document.querySelector('.btn-add').addEventListener('click', addSubject);
    document.querySelector('.btn-import').addEventListener('click', importSubjects);
    document.querySelector('.btn-help').addEventListener('click', showHelp);
    
    // Wizard shows automatically
    document.getElementById('subjectWizard').style.display = "flex";
});