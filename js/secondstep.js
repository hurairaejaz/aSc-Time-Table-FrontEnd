document.addEventListener('DOMContentLoaded', function() {
    // Store answers in an object
    const wizardAnswers = {
        step2: {
            courseSubject: 'notSure',
            organizedClasses: 'notSure',
            individualSchedule: 'notSure',
            subjectOptions: 'notSure',
            multipleBuildings: 'notSure',
            differentWeeks: 'no',
            moreThan5Days: 'notSure',
            termSpecificLessons: 'notSure',
            consecutiveLessonsLimit: 'notSure',
            avoidTeacherGaps: 'notSure',
            consistentSubjectPeriods: 'notSure',
            studentGapsAllowed: 'no',
            lateStartOlderKids: 'notSure',
            zeroPeriod: 'notSure',
            twoShifts: 'notSure',
            unevenLessonDistribution: 'notSure'
        }
    };
    
    // Set up event listeners for all radio buttons
    document.querySelectorAll('input[type="radio"]').forEach(radio => {
        radio.addEventListener('change', function() {
            const name = this.name;
            const value = this.value;
            
            // Update answers object
            wizardAnswers.step2[name] = value;
            
            console.log('Updated answers:', wizardAnswers);
        });
    });
    
   // Navigation buttons functionality
document.querySelector('.btn-next').addEventListener('click', function() {
    // Save data before proceeding (you would implement this)
    console.log('Proceeding to next step with answers:', wizardAnswers);
    
    // Redirect to third.html
    window.location.href = 'thirdstep.html';
});

document.querySelector('.btn-previous').addEventListener('click', function() {
    // Go back to previous step (popup.html)
    window.location.href = 'popup.html';
});

document.querySelector('.btn-close').addEventListener('click', function() {
    // Close the wizard and return to main page
    window.location.href = 'main.html';
});
});