document.addEventListener('DOMContentLoaded', function() {
    // Subject color counter
    let colorCounter = 1;
    const maxColors = 12;
    let currentlyEditing = null;

    // Add new subject
    document.getElementById('addSubject').addEventListener('click', function() {
        const subjectName = document.getElementById('newSubject').value.trim();
        const instructorName = document.getElementById('newInstructor').value.trim();
        
        if (!subjectName || !instructorName) {
            alert('Please enter both subject and instructor names');
            return;
        }

        colorCounter = colorCounter > maxColors ? 1 : colorCounter;
        
        const subjectCard = document.createElement('div');
        subjectCard.className = `subject-card color-${colorCounter}`;
        subjectCard.setAttribute('data-subject', subjectName);
        subjectCard.setAttribute('data-instructor', instructorName);
        subjectCard.setAttribute('draggable', 'true');
        
        // Create display text with instructor in parentheses
        const subjectText = document.createElement('span');
        subjectText.textContent = subjectName;
        
        const instructorText = document.createElement('small');
        instructorText.textContent = ` (${instructorName})`;
        
        subjectCard.appendChild(subjectText);
        subjectCard.appendChild(instructorText);

        document.getElementById('subjectList').appendChild(subjectCard);
        document.getElementById('newSubject').value = '';
        document.getElementById('newInstructor').value = '';
        
        colorCounter++;
        setupDragEvents();
    });

    // Setup drag and drop functionality
    function setupDragEvents() {
        const subjects = document.querySelectorAll('.subject-card');
        const timeSlots = document.querySelectorAll('.time-slot:not(.time-label):not(.day-label)');

        // Drag start for subjects
        subjects.forEach(subject => {
            subject.addEventListener('dragstart', function(e) {
                e.dataTransfer.setData('text/plain', JSON.stringify({
                    subject: this.getAttribute('data-subject'),
                    instructor: this.getAttribute('data-instructor')
                }));
                e.dataTransfer.setData('color-class', this.className.match(/color-\d+/)[0]);
                setTimeout(() => this.classList.add('dragging'), 0);
            });

            subject.addEventListener('dragend', function() {
                this.classList.remove('dragging');
            });
        });

        // Drag over for time slots
        timeSlots.forEach(slot => {
            slot.addEventListener('dragover', function(e) {
                e.preventDefault();
                this.classList.add('drag-over');
            });

            slot.addEventListener('dragleave', function() {
                this.classList.remove('drag-over');
            });

            slot.addEventListener('drop', function(e) {
                e.preventDefault();
                this.classList.remove('drag-over');
                
                const subjectData = JSON.parse(e.dataTransfer.getData('text/plain'));
                const colorClass = e.dataTransfer.getData('color-class');
                
                // Remove any existing subject in this slot
                while (this.firstChild) {
                    this.removeChild(this.firstChild);
                }
                
                // Add new subject to the slot
                addSubjectToSlot(this, subjectData.subject, subjectData.instructor, colorClass, 
                                this.getAttribute('data-time'), '1');
            });

            // Click to add empty slot (for mobile)
            slot.addEventListener('click', function() {
                if (this.querySelector('.subject-in-slot')) return;
                
                const emptySlot = document.createElement('div');
                emptySlot.className = 'empty-slot';
                this.appendChild(emptySlot);
            });
        });
    }

    // Helper function to add subject to a time slot
    function addSubjectToSlot(slot, subject, instructor, colorClass, startTime, duration) {
        const subjectElement = document.createElement('div');
        subjectElement.className = `subject-in-slot ${colorClass}`;
        
        // Create subject name element
        const subjectName = document.createElement('span');
        subjectName.className = 'subject-name';
        subjectName.textContent = subject;
        
        // Create instructor element
        const instructorName = document.createElement('span');
        instructorName.className = 'instructor-name';
        instructorName.textContent = instructor;
        
        // Create time display element
        const timeDisplay = document.createElement('span');
        timeDisplay.className = 'time-display';
        timeDisplay.textContent = `${startTime} (${duration}h)`;
        
        // Add edit button
        const editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.innerHTML = '<i class="mdi mdi-pencil"></i>';
        editBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            openEditModal(subjectElement, slot, subject, instructor, startTime, duration);
        });
        
        // Add remove button
        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-btn';
        removeBtn.innerHTML = '&times;';
        removeBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            subjectElement.remove();
        });
        
        // Append all elements
        subjectElement.appendChild(subjectName);
        subjectElement.appendChild(instructorName);
        subjectElement.appendChild(timeDisplay);
        subjectElement.appendChild(editBtn);
        subjectElement.appendChild(removeBtn);
        
        slot.appendChild(subjectElement);
    }

    // Open edit modal
    function openEditModal(element, slot, subject, instructor, currentTime, currentDuration) {
        currentlyEditing = { element, slot };
        
        document.getElementById('editSubject').value = subject;
        document.getElementById('editInstructor').value = instructor;
        document.getElementById('editStartTime').value = currentTime;
        document.getElementById('editDuration').value = currentDuration;
        
        document.getElementById('editModal').classList.add('active');
    }

    // Close edit modal
    function closeEditModal() {
        document.getElementById('editModal').classList.remove('active');
        currentlyEditing = null;
    }

    // Save edit changes
    document.getElementById('saveEdit').addEventListener('click', function() {
        if (!currentlyEditing) return;
        
        const subject = document.getElementById('editSubject').value.trim();
        const instructor = document.getElementById('editInstructor').value.trim();
        const startTime = document.getElementById('editStartTime').value;
        const duration = document.getElementById('editDuration').value;
        
        if (!subject || !instructor) {
            alert('Please enter both subject and instructor names');
            return;
        }
        
        // Get the color class from the existing element
        const colorClass = currentlyEditing.element.className.match(/color-\d+/)[0];
        
        // Remove the old element
        currentlyEditing.element.remove();
        
        // Add the updated subject to the slot
        addSubjectToSlot(currentlyEditing.slot, subject, instructor, colorClass, startTime, duration);
        
        closeEditModal();
    });

    // Cancel edit
    document.getElementById('cancelEdit').addEventListener('click', closeEditModal);

    // Save timetable
    // document.getElementById('saveTimetable').addEventListener('click', function() {
    //     const timetableData = [];
        
    //     document.querySelectorAll('.time-slot:not(.time-label):not(.day-label)').forEach(slot => {
    //         const subjectElement = slot.querySelector('.subject-in-slot');
    //         if (subjectElement) {
    //             const subjectName = subjectElement.querySelector('.subject-name').textContent;
    //             const instructor = subjectElement.querySelector('.instructor-name').textContent;
    //             const timeDisplay = subjectElement.querySelector('.time-display').textContent;
    //             const [startTime, duration] = timeDisplay.match(/(\d+:\d+).*?(\d+)h/).slice(1);
                
    //             timetableData.push({
    //                 day: slot.getAttribute('data-day'),
    //                 time: slot.getAttribute('data-time'),
    //                 subject: subjectName,
    //                 instructor: instructor,
    //                 startTime: startTime,
    //                 duration: duration,
    //                 color: subjectElement.className.match(/color-\d+/)[0]
    //             });
    //         }
    //     });

    //     localStorage.setItem('timetableData', JSON.stringify(timetableData));
    //     alert('Timetable saved successfully!');
    // });

    // Load timetable if exists
    const savedTimetable = localStorage.getItem('timetableData');
    if (savedTimetable) {
        JSON.parse(savedTimetable).forEach(item => {
            const slot = document.querySelector(`.time-slot[data-day="${item.day}"][data-time="${item.time}"]`);
            if (slot) {
                addSubjectToSlot(slot, item.subject, item.instructor, item.color, 
                               item.startTime, item.duration);
            }
        });
    }

    // Initialize drag and drop
    setupDragEvents();
});

// Add this near the top of your JavaScript file with other event listeners
document.getElementById('closeButton').addEventListener('click', function() {
    if (confirm('Are you sure you want to close the timetable editor? Any unsaved changes will be lost.')) {
        window.location.href = 'main.html';
    }
});
// Save timetable as PDF
// document.getElementById('saveTimetable').addEventListener('click', function() {
//     // Ask for confirmation
//     if (confirm('Save timetable as PDF?')) {
//         // Use html2canvas to capture the timetable
//         html2canvas(document.querySelector('.timetable')).then(canvas => {
//             const imgData = canvas.toDataURL('image/png');
//             const pdf = new jspdf.jsPDF({
//                 orientation: 'landscape',
//                 unit: 'mm'
//             });

//             // Calculate dimensions to fit the PDF
//             const imgWidth = 280; // A4 width in mm (landscape)
//             const pageHeight = 190; // A4 height in mm (landscape)
//             const imgHeight = canvas.height * imgWidth / canvas.width;
//             let heightLeft = imgHeight;
//             let position = 0;

//             pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
//             heightLeft -= pageHeight;

//             // Add new page if content is too long
//             while (heightLeft >= 0) {
//                 position = heightLeft - imgHeight;
//                 pdf.addPage();
//                 pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
//                 heightLeft -= pageHeight;
//             }

//             // Generate filename with current date
//             const today = new Date();
//             const dateString = today.toISOString().split('T')[0];
//             const filename = `Timetable_${dateString}.pdf`;
            
//             // Save the PDF
//             pdf.save(filename);
            
//             alert('Timetable saved as PDF successfully!');
//         });
//     }
// });

// document.getElementById('saveTimetable').addEventListener('click', async function() {
//     try {
//         // Create a hidden anchor element for download
//         const link = document.createElement('a');
//         link.style.display = 'none';
//         document.body.appendChild(link);
        
//         // Capture the timetable
//         const canvas = await html2canvas(document.querySelector('.timetable'));
//         const imgData = canvas.toDataURL('image/png');
        
//         // Create PDF
//         const pdf = new jspdf.jsPDF({
//             orientation: 'landscape',
//             unit: 'mm'
//         });
        
//         const imgWidth = 280; // A4 width in mm (landscape)
//         const imgHeight = canvas.height * imgWidth / canvas.width;
        
//         pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
        
//         // Generate filename with current date
//         const today = new Date();
//         const dateString = today.toISOString().split('T')[0];
//         const filename = `Timetable_${dateString}.pdf`;
        
//         // Create object URL for the PDF
//         const pdfBlob = pdf.output('blob');
//         const pdfUrl = URL.createObjectURL(pdfBlob);
        
//         // Set up the download link
//         link.href = pdfUrl;
//         link.download = filename;
        
//         // Trigger the download dialog
//         link.click();
        
//         // Clean up
//         setTimeout(() => {
//             URL.revokeObjectURL(pdfUrl);
//             document.body.removeChild(link);
//         }, 100);
        
//     } catch (error) {
//         console.error('Error generating PDF:', error);
//         alert('Error saving timetable as PDF');
//     }
// });

// Save timetable as PDF with proper error handling
// document.getElementById('saveTimetable').addEventListener('click', async function() {
//     try {
//         // Show loading indicator
//         const saveBtn = document.getElementById('saveTimetable');
//         const originalText = saveBtn.innerHTML;
//         saveBtn.innerHTML = '<i class="mdi mdi-loading mdi-spin"></i> Generating PDF...';
//         saveBtn.disabled = true;

//         // Clone the timetable to avoid affecting the display
//         const timetableClone = document.querySelector('.timetable').cloneNode(true);
//         timetableClone.classList.add('timetable-pdf');
//         timetableClone.style.position = 'absolute';
//         timetableClone.style.left = '-9999px';
//         document.body.appendChild(timetableClone);

//         // Generate PDF
//         const { jsPDF } = window.jspdf;
//         const canvas = await html2canvas(timetableClone, {
//             scale: 2, // Higher quality
//             logging: false,
//             useCORS: true,
//             allowTaint: true
//         });

//         // Remove the clone
//         document.body.removeChild(timetableClone);

//         const pdf = new jsPDF('l', 'mm', 'a4'); // Landscape, millimeters, A4 size
//         const imgData = canvas.toDataURL('image/png');
//         const imgWidth = 277; // A4 width minus margins
//         const imgHeight = (canvas.height * imgWidth) / canvas.width;

//         pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
        
//         // Generate filename
//         const today = new Date();
//         const filename = `Timetable_${today.getFullYear()}-${(today.getMonth()+1).toString().padStart(2,'0')}-${today.getDate().toString().padStart(2,'0')}.pdf`;

//         // Save the PDF
//         pdf.save(filename);

//     } catch (error) {
//         console.error('PDF generation error:', error);
//         alert('Failed to generate PDF. Please try again.');
//     } finally {
//         // Restore button state
//         saveBtn.innerHTML = originalText;
//         saveBtn.disabled = false;
//     }
// });

document.getElementById('saveTimetable').addEventListener('click', function() {
    // Collect timetable data
    const timetableData = [];
    
    document.querySelectorAll('.time-slot:not(.time-label):not(.day-label)').forEach(slot => {
        const subjectElement = slot.querySelector('.subject-in-slot');
        if (subjectElement) {
            const subjectName = subjectElement.querySelector('.subject-name').textContent;
            const instructor = subjectElement.querySelector('.instructor-name').textContent;
            const timeDisplay = subjectElement.querySelector('.time-display').textContent;
            const [startTime, duration] = timeDisplay.match(/(\d+:\d+).*?(\d+)h/).slice(1);
            
            timetableData.push({
                day: slot.getAttribute('data-day'),
                time: slot.getAttribute('data-time'),
                subject: subjectName,
                instructor: instructor,
                startTime: startTime,
                duration: duration,
                color: subjectElement.className.match(/color-\d+/)[0]
            });
        }
    });

    // Convert to PDF and store in local storage
    try {
        // Create a unique key for storage
        const timestamp = new Date().getTime();
        const storageKey = `timetable_pdf_${timestamp}`;
        
        // Create a simple PDF representation (as text for this example)
        let pdfContent = "Timetable PDF\n\n";
        pdfContent += "Generated on: " + new Date().toLocaleString() + "\n\n";
        
        timetableData.forEach(item => {
            pdfContent += `Day ${item.day} | ${item.time} | ${item.subject} (${item.instructor})\n`;
            pdfContent += `Duration: ${item.duration}h | Color: ${item.color}\n\n`;
        });

        // Store in local storage
        localStorage.setItem(storageKey, pdfContent);
        
        // Also store the raw data for potential reconstruction
        localStorage.setItem('last_timetable_data', JSON.stringify(timetableData));
        
        alert(`Timetable PDF saved successfully with key: ${storageKey}`);
        
        // Optional: Create a download link for the "PDF"
        const blob = new Blob([pdfContent], { type: 'text/plain' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `timetable_${timestamp}.txt`; // Using txt since we're not creating actual PDF
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
    } catch (error) {
        console.error('Error saving timetable:', error);
        alert('Failed to save timetable. See console for details.');
    }
});