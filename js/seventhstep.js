 
        document.addEventListener('DOMContentLoaded', function() {
            // Initialize Bootstrap modals
            const helpModal = new bootstrap.Modal(document.getElementById('helpModal'));
            const importModal = new bootstrap.Modal(document.getElementById('importModal'));
            
            // Help button functionality
            document.getElementById('helpBtn').addEventListener('click', function() {
                helpModal.show();
            });
            
            document.getElementById('helpLink').addEventListener('click', function(e) {
                e.preventDefault();
                helpModal.show();
            });
            
            // Save button functionality
            document.getElementById('saveBtn').addEventListener('click', function() {
                const timetableName = document.getElementById('timetableName').value;
                const importRequests = document.getElementById('importRequests').checked;
                const importLessons = document.getElementById('importLessons').checked;
                
                if (!timetableName) {
                    showStatusMessage('Please enter a timetable name before saving.', 'error');
                    return;
                }
                
                // Simulate save operation
                setTimeout(() => {
                    showStatusMessage('Progress saved successfully!', 'success');
                    // Save to localStorage
                    localStorage.setItem('timetableDraft', JSON.stringify({
                        name: timetableName,
                        importRequests,
                        importLessons
                    }));
                }, 800);
            });
            
            // Import button functionality
            document.getElementById('importBtn').addEventListener('click', function() {
                importModal.show();
            });
            
            document.getElementById('confirmImport').addEventListener('click', function() {
                const importType = document.getElementById('importType').value;
                
                // Update checkboxes based on selection
                if (importType === 'requests' || importType === 'both') {
                    document.getElementById('importRequests').checked = true;
                }
                if (importType === 'lessons' || importType === 'both') {
                    document.getElementById('importLessons').checked = true;
                }
                
                // Simulate file processing
                setTimeout(() => {
                    showStatusMessage('Data imported successfully!', 'success');
                    importModal.hide();
                }, 1000);
            });
            
            // Previous button functionality - goes to secondstep.html
            document.getElementById('previousBtn').addEventListener('click', function() {
                window.location.href = 'sixthstep.html';
            });
            
            // Finish button functionality - saves and goes to main.html
            document.getElementById('finishBtn').addEventListener('click', function() {
                const timetableName = document.getElementById('timetableName').value;
                
                if (!timetableName) {
                    showStatusMessage('Please enter a timetable name before finishing.', 'error');
                    return;
                }
                
                // Save data before finishing
                const importRequests = document.getElementById('importRequests').checked;
                const importLessons = document.getElementById('importLessons').checked;
                
                localStorage.setItem('timetableDraft', JSON.stringify({
                    name: timetableName,
                    importRequests,
                    importLessons
                }));
                
                // Simulate completion
                showStatusMessage('Timetable generation completed! Redirecting...', 'success');
                
                setTimeout(() => {
                    window.location.href = 'main.html';
                }, 1500);
            });
            
            // Close button functionality - goes to main.html
            document.getElementById('closeBtn').addEventListener('click', function() {
                if (confirm('Are you sure you want to close the wizard? Any unsaved changes will be lost.')) {
                    window.location.href = 'main.html';
                }
            });
            
            // Generate timetable button functionality
            document.getElementById('generateTimetable').addEventListener('click', function() {
                const timetableName = document.getElementById('timetableName').value;
                const importRequests = document.getElementById('importRequests').checked;
                const importLessons = document.getElementById('importLessons').checked;
                
                if (!timetableName) {
                    showStatusMessage('Please enter a timetable name.', 'error');
                    return;
                }
                
                showStatusMessage('Generating timetable... This may take a moment.', 'success');
                
                // Simulate generation process
                setTimeout(() => {
                    showStatusMessage(`Timetable "${timetableName}" generated successfully!`, 'success');
                }, 2000);
            });
            
            // Helper function to show status messages
            function showStatusMessage(message, type) {
                const statusElement = document.getElementById('generationStatus');
                statusElement.textContent = message;
                statusElement.className = `status-message ${type}`;
                statusElement.style.display = 'block';
                
                // Hide after 5 seconds
                setTimeout(() => {
                    statusElement.style.display = 'none';
                }, 5000);
            }
            
            // Load any saved data
            const savedData = localStorage.getItem('timetableDraft');
            if (savedData) {
                const data = JSON.parse(savedData);
                document.getElementById('timetableName').value = data.name || '';
                document.getElementById('importRequests').checked = data.importRequests || false;
                document.getElementById('importLessons').checked = data.importLessons || false;
            }
        });