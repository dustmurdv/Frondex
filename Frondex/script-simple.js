  // Simple Frondex JavaScript functionality
console.log('Frondex script loaded!');

// Theme toggle
function initializeThemeToggle() {
    const themeToggle = document.getElementById('theme-toggle');
    const html = document.documentElement;
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            html.classList.toggle('dark');
            localStorage.setItem('theme', html.classList.contains('dark') ? 'dark' : 'light');
        });
        
        // Check for saved theme preference
        if (localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            html.classList.add('dark');
        } else {
            html.classList.remove('dark');
        }
    }
}

// Mobile menu toggle
function initializeMobileMenu() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }
}

// Profile dropdown functionality
function initializeProfileDropdown() {
    const profileButton = document.getElementById('profile-button');
    const profileDropdown = document.getElementById('profile-dropdown');
    
    if (profileButton && profileDropdown) {
        // Toggle dropdown when profile button is clicked
        profileButton.addEventListener('click', (e) => {
            e.stopPropagation();
            profileDropdown.classList.toggle('hidden');
            
            // Add mobile-specific positioning logic
            if (!profileDropdown.classList.contains('hidden')) {
                positionDropdownOnMobile();
            }
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!profileButton.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.add('hidden');
            }
        });
        
        // Close dropdown with ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !profileDropdown.classList.contains('hidden')) {
                profileDropdown.classList.add('hidden');
            }
        });
        
        // Handle window resize for mobile responsiveness
        window.addEventListener('resize', () => {
            if (!profileDropdown.classList.contains('hidden')) {
                positionDropdownOnMobile();
            }
        });
        
        // Handle profile menu item clicks
        const profileMenuItems = profileDropdown.querySelectorAll('a');
        profileMenuItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const action = item.textContent.trim();
                
                switch (action) {
                    case 'Мой профиль':
                        // Allow navigation to profile page
                        console.log('Переход на страницу профиля');
                        break;
                    case 'Избранное':
                        e.preventDefault();
                        console.log('Избранное clicked');
                        // Add your favorites logic here
                        break;
                    case 'Настройки':
                        e.preventDefault();
                        console.log('Настройки clicked');
                        // Add your settings logic here
                        break;
                    case 'Выйти':
                        e.preventDefault();
                        console.log('Выйти clicked');
                        // Add your logout logic here
                        break;
                }
                
                // Close dropdown after action
                profileDropdown.classList.add('hidden');
            });
        });
    }
}

// Mobile-specific dropdown positioning
function positionDropdownOnMobile() {
    const profileDropdown = document.getElementById('profile-dropdown');
    const profileButton = document.getElementById('profile-button');
    
    if (!profileDropdown || !profileButton) return;
    
    const buttonRect = profileButton.getBoundingClientRect();
    const dropdownRect = profileDropdown.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    
    // Always align dropdown to the right edge of the profile button
    profileDropdown.style.right = '0';
    profileDropdown.style.left = 'auto';
    
    // Check if dropdown would go off-screen to the right
    if (buttonRect.right > viewportWidth - 20) {
        // If button is too close to right edge, adjust dropdown position
        profileDropdown.style.right = 'auto';
        profileDropdown.style.left = '0';
    }
    
    // Check if dropdown would go off-screen to the bottom
    if (buttonRect.bottom + dropdownRect.height > window.innerHeight) {
        profileDropdown.style.top = 'auto';
        profileDropdown.style.bottom = '100%';
        profileDropdown.style.marginTop = '0';
        profileDropdown.style.marginBottom = '0.5rem';
    } else {
        profileDropdown.style.top = '100%';
        profileDropdown.style.bottom = 'auto';
        profileDropdown.style.marginTop = '0.5rem';
        profileDropdown.style.marginBottom = '0';
    }
}

// Add Lesson Modal Functionality
function initializeAddLessonModal() {
    console.log('Initializing Add Lesson Modal...');
    
    const addLessonBtn = document.getElementById('add-lesson-btn');
    const addLessonModal = document.getElementById('add-lesson-modal');
    const closeAddLessonModal = document.getElementById('close-add-lesson-modal');
    const cancelAddLesson = document.getElementById('cancel-add-lesson');
    const addLessonForm = document.getElementById('add-lesson-form');
    
    console.log('Elements found:', {
        addLessonBtn: !!addLessonBtn,
        addLessonModal: !!addLessonModal,
        closeAddLessonModal: !!closeAddLessonModal,
        cancelAddLesson: !!cancelAddLesson,
        addLessonForm: !!addLessonForm
    });
    
    if (!addLessonBtn) {
        console.error('Add lesson button not found!');
        return;
    }
    
    if (!addLessonModal) {
        console.error('Add lesson modal not found!');
        return;
    }
    
    // Open modal when Add button is clicked
    addLessonBtn.addEventListener('click', function() {
        console.log('Add lesson button clicked!');
        addLessonModal.classList.remove('hidden');
        addLessonModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
        console.log('Modal should be visible now');
    });
    
    // Close modal functions
    function closeModal() {
        addLessonModal.classList.add('hidden');
        addLessonModal.classList.remove('flex');
        document.body.style.overflow = 'auto';
        if (addLessonForm) {
            addLessonForm.reset();
        }
    }
    
    if (closeAddLessonModal) {
        closeAddLessonModal.addEventListener('click', closeModal);
    }
    
    if (cancelAddLesson) {
        cancelAddLesson.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    addLessonModal.addEventListener('click', function(event) {
        if (event.target === addLessonModal) {
            closeModal();
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && !addLessonModal.classList.contains('hidden')) {
            closeModal();
        }
    });
    
    // Handle form submission
    if (addLessonForm) {
        addLessonForm.addEventListener('submit', function(event) {
            event.preventDefault();
            console.log('Lesson form submitted!');
            
            const formData = new FormData(addLessonForm);
            const lessonData = {
                title: formData.get('title'),
                category: formData.get('category'),
                description: formData.get('description'),
                content: formData.get('content'),
                date: new Date().toLocaleDateString('ru-RU')
            };
            
            console.log('Lesson data:', lessonData);
            
            // Validate required fields
            if (!lessonData.title || !lessonData.category || !lessonData.description) {
                alert('Пожалуйста, заполните все обязательные поля');
                return;
            }
            
            // Check if we're editing or creating
            const isEditing = addLessonForm.dataset.editMode === 'true';
            const editId = addLessonForm.dataset.editId;
            
            if (isEditing && editId) {
                // Update existing lesson
                let lessons = JSON.parse(localStorage.getItem('frondex-lessons') || '[]');
                const lessonIndex = lessons.findIndex(l => l.id == editId);
                
                if (lessonIndex !== -1) {
                    lessonData.id = parseInt(editId);
                    lessons[lessonIndex] = lessonData;
                    localStorage.setItem('frondex-lessons', JSON.stringify(lessons));
                    
                    // Update the card on the page
                    updateLessonCardOnPage(lessonData);
                    
                    // Reset edit mode
                    addLessonForm.dataset.editMode = 'false';
                    delete addLessonForm.dataset.editId;
                    
                    showSuccessMessage('Урок успешно обновлен!');
                }
            } else {
                // Create new lesson
                let lessons = JSON.parse(localStorage.getItem('frondex-lessons') || '[]');
                lessonData.id = Date.now();
                lessons.push(lessonData);
                localStorage.setItem('frondex-lessons', JSON.stringify(lessons));
                
                // Add lesson card to the page dynamically
                addLessonCardToPage(lessonData);
                
                showSuccessMessage('Урок успешно добавлен!');
            }
            
            // Close modal
            closeModal();
        });
    }
}

// Add Project Modal Functionality
function initializeAddProjectModal() {
    console.log('Initializing Add Project Modal...');
    
    const addProjectBtn = document.getElementById('add-project-btn');
    const addProjectModal = document.getElementById('add-project-modal');
    const closeAddProjectModal = document.getElementById('close-add-project-modal');
    const cancelAddProject = document.getElementById('cancel-add-project');
    const addProjectForm = document.getElementById('add-project-form');
    
    if (!addProjectBtn) {
        console.error('Add project button not found!');
        return;
    }
    
    if (!addProjectModal) {
        console.error('Add project modal not found!');
        return;
    }
    
    // Open modal when Add button is clicked
    addProjectBtn.addEventListener('click', function() {
        console.log('Add project button clicked!');
        addProjectModal.classList.remove('hidden');
        addProjectModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    });
    
    // Close modal functions
    function closeModal() {
        addProjectModal.classList.add('hidden');
        addProjectModal.classList.remove('flex');
        document.body.style.overflow = 'auto';
        if (addProjectForm) {
            addProjectForm.reset();
            // Clear edit mode and file data
            delete addProjectForm.dataset.editMode;
            delete addProjectForm.dataset.editId;
            delete addProjectForm.dataset.originalFile;
        }
    }
    
    if (closeAddProjectModal) {
        closeAddProjectModal.addEventListener('click', closeModal);
    }
    
    if (cancelAddProject) {
        cancelAddProject.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    addProjectModal.addEventListener('click', function(event) {
        if (event.target === addProjectModal) {
            closeModal();
        }
    });
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && !addProjectModal.classList.contains('hidden')) {
            closeModal();
        }
    });
    
    // Initialize file handling
    initializeFileHandling();
    
    // Handle form submission
    if (addProjectForm) {
        addProjectForm.addEventListener('submit', async function(event) {
            event.preventDefault();
            console.log('Project form submitted!');
            
            const formData = new FormData(addProjectForm);
            const fileData = await getSelectedFileData();
            
            const projectData = {
                title: formData.get('title'),
                status: formData.get('status'),
                description: formData.get('description'),
                technologies: formData.get('technologies'),
                live_link: formData.get('live_link'),
                github_link: formData.get('github_link'),
                file: fileData,
                date: new Date().toLocaleDateString('ru-RU')
            };
            
            console.log('Project data:', projectData);
            
            // Validate required fields
            if (!projectData.title || !projectData.status || !projectData.description || !projectData.technologies) {
                alert('Пожалуйста, заполните все обязательные поля');
                return;
            }
            
            // Check if we're editing or creating
            const isEditing = addProjectForm.dataset.editMode === 'true';
            const editId = addProjectForm.dataset.editId;
            
            if (isEditing && editId) {
                // Update existing project
                let projects = JSON.parse(localStorage.getItem('frondex-projects') || '[]');
                const projectIndex = projects.findIndex(p => p.id == editId);
                
                if (projectIndex !== -1) {
                    projectData.id = parseInt(editId);
                    
                    // If no new file is selected, keep the original file
                    if (!projectData.file && addProjectForm.dataset.originalFile) {
                        try {
                            projectData.file = JSON.parse(addProjectForm.dataset.originalFile);
                        } catch (e) {
                            console.error('Error parsing original file data:', e);
                        }
                    }
                    
                    projects[projectIndex] = projectData;
                    localStorage.setItem('frondex-projects', JSON.stringify(projects));
                    
                    // Update the card on the page
                    updateProjectCardOnPage(projectData);
                    
                    // Reset edit mode and original file data
                    addProjectForm.dataset.editMode = 'false';
                    delete addProjectForm.dataset.editId;
                    delete addProjectForm.dataset.originalFile;
                    
                    showSuccessMessage('Проект успешно обновлен!');
                }
            } else {
                // Create new project
                let projects = JSON.parse(localStorage.getItem('frondex-projects') || '[]');
                projectData.id = Date.now();
                projects.push(projectData);
                localStorage.setItem('frondex-projects', JSON.stringify(projects));
                
                // Add project card to the page dynamically
                addProjectCardToPage(projectData);
                
                showSuccessMessage('Проект успешно добавлен!');
            }
            
            // Close modal
            closeModal();
        });
    }
}

// Show/Hide additional lessons
function initializeShowAllLessons() {
    const showAllBtn = document.getElementById('show-all-lessons');
    const additionalLessons = document.getElementById('additional-lessons');
    
    if (showAllBtn && additionalLessons) {
        showAllBtn.addEventListener('click', function() {
            if (additionalLessons.classList.contains('hidden')) {
                additionalLessons.classList.remove('hidden');
                showAllBtn.textContent = 'Скрыть';
            } else {
                additionalLessons.classList.add('hidden');
                // Update count dynamically
                updateLessonCount();
            }
        });
    }
    
    // Also handle dynamic lesson count updates
    updateLessonCount();
}

// Function to update lesson count
function updateLessonCount() {
    const showAllBtn = document.getElementById('show-all-lessons');
    const additionalLessons = document.getElementById('additional-lessons');
    
    if (showAllBtn) {
        // Count all lesson cards in the cheatsheets section
        const cheatsheetsSection = document.getElementById('cheatsheets');
        if (cheatsheetsSection) {
            const allLessonCards = cheatsheetsSection.querySelectorAll('.card-hover');
            const totalLessons = allLessonCards.length;
            
            // Check if additional lessons are hidden
            if (additionalLessons && additionalLessons.classList.contains('hidden')) {
                showAllBtn.textContent = `Показать все (${totalLessons})`;
            } else {
                showAllBtn.textContent = 'Скрыть';
            }
        }
    }
}

// Show/Hide additional projects
function initializeShowAllProjects() {
    const showAllProjectsBtn = document.getElementById('show-all-projects');
    const additionalProjects = document.getElementById('additional-projects');
    
    if (showAllProjectsBtn && additionalProjects) {
        showAllProjectsBtn.addEventListener('click', function() {
            if (additionalProjects.classList.contains('hidden')) {
                additionalProjects.classList.remove('hidden');
                showAllProjectsBtn.textContent = 'Скрыть';
            } else {
                additionalProjects.classList.add('hidden');
                showAllProjectsBtn.textContent = 'Показать все';
            }
        });
    }
    
    // Also handle dynamic project count updates
    updateProjectCount();
}

// Function to update project count
function updateProjectCount() {
    const showAllProjectsBtn = document.getElementById('show-all-projects');
    if (showAllProjectsBtn) {
        const totalProjects = document.querySelectorAll('#projects .card-hover').length;
        const visibleProjects = document.querySelectorAll('#projects .card-hover:not(.hidden)').length;
        
        if (totalProjects > visibleProjects) {
            showAllProjectsBtn.textContent = `Показать все (${totalProjects})`;
        } else {
            showAllProjectsBtn.textContent = 'Скрыть';
        }
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded - Initializing Frondex...');
    
    try {
        initializeThemeToggle();
        console.log('Theme toggle initialized');
        
        initializeMobileMenu();
        console.log('Mobile menu initialized');
        
        initializeProfileDropdown();
        console.log('Profile dropdown initialized');
        
        initializeAddLessonModal();
        console.log('Add lesson modal initialized');
        
        initializeAddProjectModal();
        console.log('Add project modal initialized');
        
        initializeViewModal();
        console.log('View modal initialized');
        
        // Initialize show all lessons functionality FIRST
        initializeShowAllLessons();
        console.log('Show all lessons initialized');
        
        // Initialize show all projects functionality
        initializeShowAllProjects();
        console.log('Show all projects initialized');
        
        // Load saved lessons and projects AFTER initializing show all
        loadSavedLessons();
        loadSavedProjects();
        console.log('Saved data loaded');
        
        // Initialize edit/delete functionality
        initializeEditDeleteFunctions();
        console.log('Edit/delete functions initialized');
        
        // Initialize lesson filtering
        initializeLessonFiltering();
        console.log('Lesson filtering initialized');
        
        // Initialize search functionality
        initializeSearch();
        console.log('Search functionality initialized');
        
        // Initialize code editor functionality
        initializeCodeEditor();
        console.log('Code editor initialized');
        
        console.log('All functions initialized successfully!');
    } catch (error) {
        console.error('Error during initialization:', error);
    }
});

// Debug function
function debugCheck() {
    console.log('=== DEBUG CHECK ===');
    console.log('Add lesson button:', document.getElementById('add-lesson-btn'));
    console.log('Add project button:', document.getElementById('add-project-btn'));
    console.log('Add lesson modal:', document.getElementById('add-lesson-modal'));
    console.log('Add project modal:', document.getElementById('add-project-modal'));
    console.log('==================');
}

// Call debug function after a delay
setTimeout(debugCheck, 2000);

// Function to add lesson card to the page
function addLessonCardToPage(lessonData) {
    console.log('Adding lesson card to page:', lessonData);
    
    const cheatsheetsSection = document.getElementById('cheatsheets');
    if (!cheatsheetsSection) {
        console.error('Cheatsheets section not found!');
        return;
    }
    
    const lessonsGrid = cheatsheetsSection.querySelector('.grid');
    if (!lessonsGrid) {
        console.error('Lessons grid not found!');
        return;
    }
    
    // Use the unified function to create lesson card
    addLessonCardToMainGrid(lessonData, lessonsGrid);
    
    // Update lesson count for "Show all" button
    updateLessonCount();
    
    console.log('Lesson card added successfully!');
}

// Function to add lesson card to the main grid (respecting the existing structure)
function addLessonCardToMainGrid(lessonData, lessonsGrid) {
    console.log('Adding lesson card to main grid:', lessonData);
    
    // Find the "additional-lessons" section to insert before it
    const additionalLessonsSection = lessonsGrid.querySelector('#additional-lessons');
    
    // Create new lesson card
    const lessonCard = document.createElement('div');
    lessonCard.className = 'bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden card-hover';
    lessonCard.setAttribute('data-category', lessonData.category);
    lessonCard.setAttribute('data-lesson-id', lessonData.id);
    
    // Generate category color
    const categoryColors = {
        'HTML': 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200',
        'CSS': 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
        'JavaScript': 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
        'React': 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
        'Node.js': 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
        'Python': 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
        'Databases': 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200',
        'Git': 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
        'Docker': 'bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200',
        'AWS': 'bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200',
        'TypeScript': 'bg-cyan-100 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-200',
        'Vue.js': 'bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200',
        'Testing': 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200',
        'Performance': 'bg-lime-100 dark:bg-lime-900 text-lime-800 dark:text-lime-200',
        'SEO': 'bg-rose-100 dark:bg-rose-900 text-rose-800 dark:text-rose-200',
        'PWA': 'bg-sky-100 dark:bg-sky-900 text-sky-800 dark:text-sky-200',
        'Accessibility': 'bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200',
        'Microservices': 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200',
        'Machine Learning': 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200',
        'Other': 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
    };
    
    const categoryColor = categoryColors[lessonData.category] || categoryColors['Other'];
    
    lessonCard.innerHTML = `
        <div class="p-6">
            <div class="flex justify-between items-start mb-3">
                <span class="px-3 py-1 ${categoryColor} text-xs font-medium rounded-full">${lessonData.category}</span>
                <div class="flex space-x-2">
                    <button class="favorite-heart text-gray-400 hover:text-red-500 transition-colors" 
                            data-lesson-id="${lessonData.id}"
                            data-title="${lessonData.title}"
                            data-category="${lessonData.category}"
                            data-description="${lessonData.description}"
                            data-date="${lessonData.date}"
                            title="Добавить в избранное">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="text-gray-400 hover:text-primary-600 edit-lesson-btn" data-lesson-id="${lessonData.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="text-gray-400 hover:text-red-500 delete-lesson-btn" data-lesson-id="${lessonData.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <h3 class="text-xl font-semibold mb-2">${lessonData.title}</h3>
            <p class="text-gray-600 dark:text-gray-300 mb-4">${lessonData.description}</p>
            <div class="flex justify-between items-center text-sm text-gray-500">
                <span>Обновлено: ${lessonData.date}</span>
                <button class="text-primary-600 dark:text-primary-400 hover:underline open-modal-btn"
                        data-title="${lessonData.title}"
                        data-category="${lessonData.category}"
                        data-date="Обновлено: ${lessonData.date}"
                        data-content="${lessonData.content}">
                    Открыть
                </button>
            </div>
        </div>
    `;
    
    // Insert before additional lessons if they exist, otherwise at the beginning
    if (additionalLessonsSection) {
        lessonsGrid.insertBefore(lessonCard, additionalLessonsSection);
    } else {
        lessonsGrid.insertBefore(lessonCard, lessonsGrid.firstChild);
    }
    
    // Initialize event handlers for the new card
    initializeLessonCardEvents(lessonCard);
    
    console.log('Lesson card added to main grid successfully!');
}

// Function to initialize event handlers for a lesson card
function initializeLessonCardEvents(lessonCard) {
    // Edit button
    const editBtn = lessonCard.querySelector('.edit-lesson-btn');
    if (editBtn) {
        editBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const lessonId = this.dataset.lessonId;
            editLesson(lessonId);
        });
    }
    
    // Delete button
    const deleteBtn = lessonCard.querySelector('.delete-lesson-btn');
    if (deleteBtn) {
        deleteBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const lessonId = this.dataset.lessonId;
            deleteLesson(lessonId);
        });
    }
    
    // Open modal button
    const openBtn = lessonCard.querySelector('.open-modal-btn');
    if (openBtn) {
        openBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const title = this.dataset.title;
            const category = this.dataset.category;
            const date = this.dataset.date;
            const content = this.dataset.content;
            
            // Open the view modal with lesson data
            openViewModal(title, category, date, content);
        });
    }
}

// Function to update lesson card on the page
function updateLessonCardOnPage(lessonData) {
    console.log('Updating lesson card on page:', lessonData);
    
    // First try to find by data-lesson-id on the card itself
    let lessonCard = document.querySelector(`[data-lesson-id="${lessonData.id}"]`);
    
    // If not found, try to find by looking for the heart button with data-lesson-id
    if (!lessonCard) {
        const heartButton = document.querySelector(`.favorite-heart[data-lesson-id="${lessonData.id}"]`);
        if (heartButton) {
            lessonCard = heartButton.closest('.lesson-card, .bg-white, .dark\\:bg-gray-800');
        }
    }
    
    if (!lessonCard) {
        console.error('Lesson card not found for update');
        return;
    }
    
    // Generate category color
    const categoryColors = {
        'HTML': 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200',
        'CSS': 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
        'JavaScript': 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
        'React': 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
        'Node.js': 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
        'Python': 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200',
        'Databases': 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200',
        'Git': 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200',
        'Docker': 'bg-teal-100 dark:bg-teal-900 text-teal-800 dark:text-teal-200',
        'AWS': 'bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200',
        'TypeScript': 'bg-cyan-100 dark:bg-cyan-900 text-cyan-800 dark:text-cyan-200',
        'Vue.js': 'bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200',
        'Testing': 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200',
        'Performance': 'bg-lime-100 dark:bg-lime-900 text-lime-800 dark:text-lime-200',
        'SEO': 'bg-rose-100 dark:bg-rose-900 text-rose-800 dark:text-rose-200',
        'PWA': 'bg-sky-100 dark:bg-sky-900 text-sky-800 dark:text-sky-200',
        'Accessibility': 'bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200',
        'Microservices': 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200',
        'Machine Learning': 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200',
        'Other': 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
    };
    
    const categoryColor = categoryColors[lessonData.category] || categoryColors['Other'];
    
    // Update the card content
    lessonCard.innerHTML = `
        <div class="p-6">
            <div class="flex justify-between items-start mb-3">
                <span class="px-3 py-1 ${categoryColor} text-xs font-medium rounded-full">${lessonData.category}</span>
                <div class="flex space-x-2">
                    <button class="favorite-heart text-gray-400 hover:text-red-500 transition-colors" 
                            data-lesson-id="${lessonData.id}"
                            data-title="${lessonData.title}"
                            data-category="${lessonData.category}"
                            data-description="${lessonData.description}"
                            data-date="${lessonData.date}"
                            title="Добавить в избранное">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="text-gray-400 hover:text-primary-600 edit-lesson-btn" data-lesson-id="${lessonData.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="text-gray-400 hover:text-red-500 delete-lesson-btn" data-lesson-id="${lessonData.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <h3 class="text-xl font-semibold mb-2">${lessonData.title}</h3>
            <p class="text-gray-600 dark:text-gray-300 mb-4">${lessonData.description}</p>
            <div class="flex justify-between items-center text-sm text-gray-500">
                <span>Обновлено: ${lessonData.date}</span>
                <button class="text-primary-600 dark:text-primary-400 hover:underline open-modal-btn"
                        data-title="${lessonData.title}"
                        data-category="${lessonData.category}"
                        data-date="Обновлено: ${lessonData.date}"
                        data-content="${lessonData.content}">
                    Открыть
                </button>
            </div>
        </div>
    `;
    
    // Re-attach event listeners after updating innerHTML
    initializeLessonCardEvents(lessonCard);
    
    console.log('Lesson card updated successfully!');
}

// Function to add project card to the page
function addProjectCardToPage(projectData) {
    console.log('Adding project card to page:', projectData);
    
    const projectsSection = document.getElementById('projects');
    if (!projectsSection) {
        console.error('Projects section not found!');
        return;
    }
    
    const projectsGrid = projectsSection.querySelector('.grid');
    if (!projectsGrid) {
        console.error('Projects grid not found!');
        return;
    }
    
    // Create new project card
    const projectCard = document.createElement('div');
    projectCard.className = 'bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden card-hover';
    projectCard.setAttribute('data-project-id', projectData.id);
    
    // Generate status color
    const statusColors = {
        'Завершен': 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
        'В разработке': 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
        'Планируется': 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
        'Приостановлен': 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    };
    
    const statusColor = statusColors[projectData.status] || statusColors['В разработке'];
    
    // Split technologies into array
    const technologies = projectData.technologies.split(',').map(tech => tech.trim());
    
    projectCard.innerHTML = `
        <div>
            <img src="${getProjectImageSrc(projectData)}" alt="${projectData.title}" class="w-full h-48 object-cover">
        </div>
        <div class="p-6">
            <div class="flex justify-between items-start mb-3">
                <span class="px-3 py-1 ${statusColor} text-xs font-medium rounded-full">${projectData.status}</span>
                <div class="flex space-x-2">
                    <button class="text-gray-400 hover:text-primary-600 edit-project-btn" data-project-id="${projectData.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="text-gray-400 hover:text-red-500 delete-project-btn" data-project-id="${projectData.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <h3 class="text-xl font-semibold mb-2">${projectData.title}</h3>
            <p class="text-gray-600 dark:text-gray-300 mb-4">${projectData.description}</p>
            <div class="flex flex-wrap gap-2 mb-4">
                ${technologies.map(tech => `<span class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded">${tech}</span>`).join('')}
            </div>
            <div class="flex justify-between items-center mt-4">
                ${projectData.live_link ? `<a href="${projectData.live_link}" target="_blank" rel="noopener noreferrer" class="text-primary-600 dark:text-primary-400 hover:underline">Подробнее</a>` : '<span class="text-gray-400">Ссылка не указана</span>'}
                ${projectData.github_link ? `<a href="${projectData.github_link}" target="_blank" rel="noopener noreferrer" class="text-gray-500 hover:text-gray-700 dark:hover:text-primary-400"><i class="fab fa-github text-xl"></i></a>` : ''}
            </div>
        </div>
    `;
    
    // Add the new card to the beginning of the grid
    projectsGrid.insertBefore(projectCard, projectsGrid.firstChild);
    
    console.log('Project card added successfully!');
}

// Function to update project card on the page
function updateProjectCardOnPage(projectData) {
    console.log('Updating project card on page:', projectData);
    
    const projectCard = document.querySelector(`[data-project-id="${projectData.id}"]`);
    if (!projectCard) {
        console.error('Project card not found for update');
        return;
    }
    
    // Generate status color
    const statusColors = {
        'Завершен': 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
        'В разработке': 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
        'Планируется': 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
        'Приостановлен': 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    };
    
    const statusColor = statusColors[projectData.status] || statusColors['В разработке'];
    
    // Split technologies into array
    const technologies = projectData.technologies.split(',').map(tech => tech.trim());
    
    // Update the card content
    projectCard.setAttribute('data-project-id', projectData.id);
    projectCard.innerHTML = `
        <div>
            <img src="${getProjectImageSrc(projectData)}" alt="${projectData.title}" class="w-full h-48 object-cover">
        </div>
        <div class="p-6">
            <div class="flex justify-between items-start mb-3">
                <span class="px-3 py-1 ${statusColor} text-xs font-medium rounded-full">${projectData.status}</span>
                <div class="flex space-x-2">
                    <button class="text-gray-400 hover:text-primary-600 edit-project-btn" data-project-id="${projectData.id}">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="text-gray-400 hover:text-red-500 delete-project-btn" data-project-id="${projectData.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
            <h3 class="text-xl font-semibold mb-2">${projectData.title}</h3>
            <p class="text-gray-600 dark:text-gray-300 mb-4">${projectData.description}</p>
            <div class="flex flex-wrap gap-2 mb-4">
                ${technologies.map(tech => `<span class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded">${tech}</span>`).join('')}
            </div>
            <div class="flex justify-between items-center mt-4">
                ${projectData.live_link ? `<a href="${projectData.live_link}" target="_blank" rel="noopener noreferrer" class="text-primary-600 dark:text-primary-400 hover:underline">Подробнее</a>` : '<span class="text-gray-400">Ссылка не указана</span>'}
                ${projectData.github_link ? `<a href="${projectData.github_link}" target="_blank" rel="noopener noreferrer" class="text-gray-500 hover:text-gray-700 dark:hover:text-primary-400"><i class="fab fa-github text-xl"></i></a>` : ''}
            </div>
        </div>
    `;
    
    console.log('Project card updated successfully!');
}

// Function to initialize lesson filtering
function initializeLessonFiltering() {
    console.log('Initializing lesson filtering...');
    
    const filterButtons = document.querySelectorAll('[data-filter]');
    if (!filterButtons.length) {
        console.log('No filter buttons found');
        return;
    }
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filterValue = this.getAttribute('data-filter');
            console.log('Filter clicked:', filterValue);
            
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('bg-primary-600', 'text-white'));
            filterButtons.forEach(btn => btn.classList.add('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300'));
            
            // Add active class to clicked button
            this.classList.remove('bg-gray-200', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-300');
            this.classList.add('bg-primary-600', 'text-white');
            
            // Filter lessons
            filterLessons(filterValue);
        });
    });
}

// Function to filter lessons by category
function filterLessons(category) {
    console.log('Filtering lessons by category:', category);
    
    // Find only lesson cards in the cheatsheets section
    const cheatsheetsSection = document.getElementById('cheatsheets');
    if (!cheatsheetsSection) {
        console.error('Cheatsheets section not found for filtering');
        return;
    }
    
    const lessonCards = cheatsheetsSection.querySelectorAll('.card-hover');
    
    lessonCards.forEach(card => {
        if (category === 'Все' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
    
    console.log('Lessons filtered successfully');
}

// Function to load saved lessons from localStorage
function loadSavedLessons() {
    console.log('Loading saved lessons...');
    const lessons = JSON.parse(localStorage.getItem('frondex-lessons') || '[]');
    console.log('Found saved lessons:', lessons.length);
    
    if (lessons.length === 0) {
        console.log('No saved lessons found');
        return;
    }
    
    // Find the lessons grid
    const cheatsheetsSection = document.getElementById('cheatsheets');
    if (!cheatsheetsSection) {
        console.error('Cheatsheets section not found!');
        return;
    }
    
    const lessonsGrid = cheatsheetsSection.querySelector('.grid');
    if (!lessonsGrid) {
        console.error('Lessons grid not found!');
        return;
    }
    
    // Add saved lessons to the beginning of the main grid (before additional lessons)
    lessons.forEach((lesson, index) => {
        console.log(`Adding lesson ${index + 1}/${lessons.length}:`, lesson.title);
        addLessonCardToMainGrid(lesson, lessonsGrid);
    });
    
    // Update lesson count for "Show all" button
    updateLessonCount();
    
    console.log('All saved lessons loaded successfully!');
}

// Function to load saved projects from localStorage
function loadSavedProjects() {
    console.log('Loading saved projects...');
    const projects = JSON.parse(localStorage.getItem('frondex-projects') || '[]');
    console.log('Found saved projects:', projects.length);
    
    projects.forEach(project => {
        addProjectCardToPage(project);
    });
}

// Function to show success message
function showSuccessMessage(message) {
    // Create success notification
    const notification = document.createElement('div');
    notification.className = 'fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 transform transition-all duration-300 translate-x-full';
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.classList.remove('translate-x-full');
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Function to initialize edit and delete functionality
function initializeEditDeleteFunctions() {
    console.log('Initializing edit/delete functions...');
    
    // Add event delegation for edit and delete buttons
    document.addEventListener('click', function(event) {
        // Edit lesson button
        if (event.target.closest('.edit-lesson-btn')) {
            const lessonId = event.target.closest('.edit-lesson-btn').getAttribute('data-lesson-id');
            console.log('Edit lesson clicked:', lessonId);
            editLesson(lessonId);
        }
        
        // Delete lesson button
        if (event.target.closest('.delete-lesson-btn')) {
            const lessonId = event.target.closest('.delete-lesson-btn').getAttribute('data-lesson-id');
            console.log('Delete lesson clicked:', lessonId);
            deleteLesson(lessonId);
        }
        
        // Edit project button
        if (event.target.closest('.edit-project-btn')) {
            const projectId = event.target.closest('.edit-project-btn').getAttribute('data-project-id');
            console.log('Edit project clicked:', projectId);
            editProject(projectId);
        }
        
        // Delete project button
        if (event.target.closest('.delete-project-btn')) {
            const projectId = event.target.closest('.delete-project-btn').getAttribute('data-project-id');
            console.log('Delete project clicked:', projectId);
            deleteProject(projectId);
        }
    });
}

// Function to edit lesson
function editLesson(lessonId) {
    const lessons = JSON.parse(localStorage.getItem('frondex-lessons') || '[]');
    const lesson = lessons.find(l => l.id == lessonId);
    
    if (lesson) {
        // Fill the add lesson form with existing data
        const form = document.getElementById('add-lesson-form');
        if (form) {
            form.querySelector('#lesson-title').value = lesson.title;
            form.querySelector('#lesson-category').value = lesson.category;
            form.querySelector('#lesson-description').value = lesson.description;
            form.querySelector('#lesson-content').value = lesson.content;
            
            // Show the modal
            const modal = document.getElementById('add-lesson-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
            
            // Change form submission to update instead of create
            form.dataset.editMode = 'true';
            form.dataset.editId = lessonId;
        }
    }
}

// Function to delete lesson
function deleteLesson(lessonId) {
    if (confirm('Вы уверены, что хотите удалить этот урок?')) {
        let lessons = JSON.parse(localStorage.getItem('frondex-lessons') || '[]');
        lessons = lessons.filter(l => l.id != lessonId);
        localStorage.setItem('frondex-lessons', JSON.stringify(lessons));
        
        // Remove from page
        const lessonCard = document.querySelector(`[data-lesson-id="${lessonId}"]`);
        if (lessonCard) {
            lessonCard.remove();
        }
        
        showSuccessMessage('Урок успешно удален!');
    }
}

// Function to edit project
function editProject(projectId) {
    const projects = JSON.parse(localStorage.getItem('frondex-projects') || '[]');
    const project = projects.find(p => p.id == projectId);
    
    if (project) {
        // Fill the add project form with existing data
        const form = document.getElementById('add-project-form');
        if (form) {
            form.querySelector('#project-title').value = project.title;
            form.querySelector('#project-status').value = project.status;
            form.querySelector('#project-description').value = project.description;
            form.querySelector('#project-technologies').value = project.technologies;
            form.querySelector('#project-live-link').value = project.live_link || '';
            form.querySelector('#project-github-link').value = project.github_link || '';
            
            // File preview removed
            
            // Store the original file data for comparison
            form.dataset.originalFile = project.file ? JSON.stringify(project.file) : '';
            
            // Clear the file input to avoid conflicts
            const fileInput = form.querySelector('#project-file');
            if (fileInput) {
                fileInput.value = '';
            }
            
            // Update the preview to show the original file
            if (project.file && project.file.type && project.file.type.startsWith('image/')) {
                const filePreview = document.getElementById('file-preview');
                if (filePreview) {
                    filePreview.classList.remove('hidden');
                }
            }
            
            // Show the modal
            const modal = document.getElementById('add-project-modal');
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
            
            // Change form submission to update instead of create
            form.dataset.editMode = 'true';
            form.dataset.editId = projectId;
        }
    }
}

// Function to delete project
function deleteProject(projectId) {
    if (confirm('Вы уверены, что хотите удалить этот проект?')) {
        let projects = JSON.parse(localStorage.getItem('frondex-projects') || '[]');
        projects = projects.filter(p => p.id != projectId);
        localStorage.setItem('frondex-projects', JSON.stringify(projects));
        
        // Remove from page
        const projectCard = document.querySelector(`[data-project-id="${projectId}"]`);
        if (projectCard) {
            projectCard.remove();
        }
        
        showSuccessMessage('Проект успешно удален!');
    }
}

// Modal functionality for viewing lessons/projects
function initializeViewModal() {
    console.log('Initializing View Modal...');
    
    const modal = document.getElementById('item-modal');
    const closeModal = document.getElementById('close-modal');
    
    if (!modal) {
        console.error('View modal not found!');
        return;
    }
    
    // Close modal with ESC key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModalFunction();
        }
    });
    
    // Close modal when clicking outside
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            closeModalFunction();
        }
    });
    
    // Close modal with close button
    if (closeModal) {
        closeModal.addEventListener('click', closeModalFunction);
    }
    
    // Function to close modal and reset code editor
    function closeModalFunction() {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = 'auto';
        
        // Hide image upload section
        const imageUploadSection = document.getElementById('image-upload-section');
        if (imageUploadSection) {
            imageUploadSection.classList.add('hidden');
        }
        
        // Hide code editor section
        const codeEditorSection = document.getElementById('code-editor-section');
        if (codeEditorSection) {
            codeEditorSection.classList.add('hidden');
        }
        
        // Clear the result area
        const codeResult = document.getElementById('code-result');
        if (codeResult) {
            codeResult.innerHTML = `
                <div class="text-gray-500 dark:text-gray-400 text-center mt-8">
                    <i class="fas fa-code text-4xl mb-2"></i>
                    <p>Результат выполнения кода появится здесь</p>
                </div>
            `;
        }
        
        // Clear the code input
        const userCode = document.getElementById('user-code');
        if (userCode) {
            userCode.value = '';
        }
    }
    
    // Add click listeners to all "Открыть" buttons
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('open-modal-btn')) {
            console.log('Open modal button clicked!');
            
            // Get data from button attributes
            const title = event.target.getAttribute('data-title');
            const category = event.target.getAttribute('data-category');
            const date = event.target.getAttribute('data-date');
            const content = event.target.getAttribute('data-content');
            
            console.log('Modal data:', { title, category, date, content });
            
            // Update modal content
            const modalTitle = document.getElementById('modal-title');
            const modalCategory = document.getElementById('modal-category');
            const modalDate = document.getElementById('modal-date');
            const modalContent = document.getElementById('modal-content');
            
            if (modalTitle) modalTitle.textContent = title || 'Название';
            if (modalCategory) modalCategory.textContent = category || 'Категория';
            if (modalContent) modalContent.innerHTML = content || 'Содержимое';
            
            // Show modal
            modal.classList.remove('hidden');
            modal.classList.add('flex');
            document.body.style.overflow = 'hidden';
            
            // Show image upload section
            const imageUploadSection = document.getElementById('image-upload-section');
            if (imageUploadSection) {
                imageUploadSection.classList.remove('hidden');
            }
            
            // Show code editor section
            const codeEditorSection = document.getElementById('code-editor-section');
            if (codeEditorSection) {
                codeEditorSection.classList.remove('hidden');
                
                // Load example code based on category and title
                const exampleCode = getExampleCode(category, title);
                const userCode = document.getElementById('user-code');
                if (userCode) {
                    userCode.value = exampleCode;
                }
                
                // Initialize code editor functionality
                initializeCodeEditor();
            }
            
            console.log('Modal should be visible now');
        }
    });
    
    // Add functionality for "Open in Full Page" button
    document.addEventListener('click', function(event) {
        if (event.target.closest('#open-full-page-btn')) {
            console.log('Open in full page button clicked!');
            const modalTitle = document.getElementById('modal-title')?.textContent || 'Урок';
            const modalCategory = document.getElementById('modal-category')?.textContent || 'Категория';
            const modalContent = document.getElementById('modal-content')?.innerHTML || 'Содержимое';
            
            // Create a new window with the modal content
            const newWindow = window.open('', '_blank', 'width=1400,height=900,scrollbars=yes,resizable=yes');
            
            if (newWindow) {
                // Get the code editor content if it exists
                const codeEditorSection = document.getElementById('code-editor-section');
                const codeEditorHTML = codeEditorSection ? codeEditorSection.outerHTML : '';
                
                const fullPageHTML = `
                    <!DOCTYPE html>
                    <html lang="ru">
                    <head>
                        <meta charset="UTF-8">
                        <meta name="viewport" content="width=device-width, initial-scale=1.0">
                        <title>${modalTitle} - Фрондекс</title>
                        <script src="https://cdn.tailwindcss.com"></script>
                        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
                        <style>
                            body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; }
                            .prose { max-width: none; }
                            .prose h1, .prose h2, .prose h3, .prose h4, .prose h5, .prose h6 { margin-top: 1.5em; margin-bottom: 0.5em; }
                            .prose p { margin-bottom: 1em; line-height: 1.6; }
                            .prose ul, .prose ol { margin-bottom: 1em; padding-left: 1.5em; }
                            .prose li { margin-bottom: 0.5em; }
                            .prose code { background-color: #f3f4f6; padding: 0.2em 0.4em; border-radius: 0.25em; font-family: 'Courier New', monospace; }
                            .prose pre { background-color: #1f2937; color: #f9fafb; padding: 1em; border-radius: 0.5em; overflow-x: auto; margin: 1em 0; }
                            .prose pre code { background-color: transparent; padding: 0; }
                        </style>
                    </head>
                    <body class="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
                        <header class="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm">
                            <div class="container max-w-7xl mx-auto px-4 py-4">
                                <div class="flex justify-between items-center">
                                    <div class="flex items-center space-x-4">
                                        <!-- Кнопка "Вернуться к урокам" - видна только на мобильных устройствах -->
                                        <a href="index.html#home" class="md:hidden flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
                                            <i class="fas fa-arrow-left text-xl"></i>
                                            <span class="font-medium">Вернуться к урокам</span>
                                        </a>
                                        <!-- Кнопка ESC - видна только на десктопе -->
                                        <button id="esc-return-btn" class="hidden md:flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg transition-colors">
                                            <i class="fas fa-keyboard text-lg"></i>
                                            <span class="font-medium">ESC</span>
                                        </button>
                                    </div>
                                    <div class="flex items-center space-x-2">
                                        <span class="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium rounded-full">${modalCategory}</span>
                                    </div>
                                </div>
                            </div>
                        </header>
                        <main class="container max-w-7xl mx-auto px-4 py-8">
                            <div class="max-w-6xl mx-auto">
                                <h1 class="text-4xl font-bold mb-8">${modalTitle}</h1>
                                <div class="prose dark:prose-invert max-w-none markdown-content mb-12">
                                    ${modalContent}
                                </div>
                                
                                <!-- Code Editor Section -->
                                ${codeEditorHTML}
                            </div>
                        </main>
                        <footer class="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-16">
                            <div class="container max-w-7xl mx-auto px-4 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
                                <p>© 2025 Фрондекс - Урок открыт в полном режиме</p>
                            </div>
                        </footer>
                        
                        <script>
                            // Code Editor Functionality for Full Page
                            function initializeFullPageCodeEditor() {
                                console.log('Initializing Full Page Code Editor...');
                                
                                const runCodeBtn = document.getElementById('run-code-btn');
                                const saveCodeBtn = document.getElementById('save-code-btn');
                                const clearCodeBtn = document.getElementById('clear-code-btn');
                                const userCode = document.getElementById('user-code');
                                const codeResult = document.getElementById('code-result');

                                if (runCodeBtn) {
                                    runCodeBtn.addEventListener('click', function() {
                                        const code = userCode.value.trim();
                                        if (!code) {
                                            showResult('Пожалуйста, введите код для выполнения.', 'error');
                                            return;
                                        }

                                        try {
                                            const result = executeCode(code);
                                            showResult(result, 'success');
                                        } catch (error) {
                                            showResult(\`Ошибка: \${error.message}\`, 'error');
                                        }
                                    });
                                }

                                if (saveCodeBtn) {
                                    saveCodeBtn.addEventListener('click', function() {
                                        const code = userCode.value;
                                        if (code.trim()) {
                                            localStorage.setItem('savedCode', code);
                                            showResult('Код успешно сохранен!', 'success');
                                        } else {
                                            showResult('Нет кода для сохранения.', 'error');
                                        }
                                    });
                                }

                                if (clearCodeBtn) {
                                    clearCodeBtn.addEventListener('click', function() {
                                        userCode.value = '';
                                        codeResult.innerHTML = \`
                                            <div class="text-gray-500 dark:text-gray-400 text-center mt-8">
                                                <i class="fas fa-code text-4xl mb-2"></i>
                                                <p>Результат выполнения кода появится здесь</p>
                                            </div>
                                        \`;
                                    });
                                }

                                // Load saved code if available
                                if (userCode) {
                                    const savedCode = localStorage.getItem('savedCode');
                                    if (savedCode) {
                                        userCode.value = savedCode;
                                    }
                                }
                            }

                            // Safe code execution function
                            function executeCode(code) {
                                try {
                                    // Detect programming language
                                    const language = detectLanguage(code);
                                    
                                    // For HTML code, render it directly
                                    if (language === 'html') {
                                        return \`<div class="bg-green-600 text-white p-4 rounded-lg">
                                            <div class="flex items-center space-x-2 mb-2">
                                                <i class="fas fa-check-circle text-green-200"></i>
                                                <span class="font-medium">Результат</span>
                                            </div>
                                            <div class="bg-gray-800 p-3 rounded mt-2">
                                                \${code}
                                            </div>
                                        </div>\`;
                                    }

                                    // For JavaScript code, try to execute it
                                    if (language === 'javascript') {
                                        // Create a function to capture console output
                                        let output = '';
                                        const originalLog = console.log;
                                        console.log = (...args) => {
                                            output += args.join(' ') + '\\n';
                                        };

                                        // Measure execution time
                                        const startTime = performance.now();
                                        
                                        try {
                                            // Execute the code
                                            eval(code);
                                            
                                            const endTime = performance.now();
                                            const executionTime = (endTime - startTime).toFixed(2);
                                            
                                            // Restore console.log
                                            console.log = originalLog;
                                            
                                            const timeInfo = \`⏱️ Время выполнения: \${executionTime}ms\\n\\n\`;
                                            return timeInfo + (output || 'Код выполнен успешно!');
                                        } catch (error) {
                                            // Restore console.log
                                            console.log = originalLog;
                                            throw error;
                                        }
                                    }

                                    return 'Неподдерживаемый язык программирования.';
                                } catch (error) {
                                    throw new Error(\`Ошибка выполнения: \${error.message}\`);
                                }
                            }

                            // Language detection function
                            function detectLanguage(code) {
                                const trimmedCode = code.trim();
                                
                                if (trimmedCode.startsWith('<') && trimmedCode.includes('</')) {
                                    return 'html';
                                }
                                
                                if (trimmedCode.includes('function') || trimmedCode.includes('const') || trimmedCode.includes('let') || trimmedCode.includes('var')) {
                                    return 'javascript';
                                }
                                
                                return 'text';
                            }

                            // Show result function
                            function showResult(message, type = 'info') {
                                const codeResult = document.getElementById('code-result');
                                if (codeResult) {
                                    if (type === 'success') {
                                        codeResult.innerHTML = \`<div class="text-green-600 dark:text-green-400">\${message}</div>\`;
                                    } else if (type === 'error') {
                                        codeResult.innerHTML = \`<div class="text-red-600 dark:text-red-400">\${message}</div>\`;
                                    } else {
                                        codeResult.innerHTML = \`<div class="text-blue-600 dark:text-blue-400">\${message}</div>\`;
                                    }
                                }
                            }

                            // Обработка клавиши ESC для возврата на сайт
                            document.addEventListener('keydown', function(event) {
                                if (event.key === 'Escape') {
                                    window.close();
                                    if (window.opener && window.opener.fullPageWindow) {
                                        window.opener.fullPageWindow = null;
                                    }
                                }
                            });
                            
                            // Кнопка ESC для возврата на сайт
                            document.addEventListener('DOMContentLoaded', function() {
                                const escReturnBtn = document.getElementById('esc-return-btn');
                                if (escReturnBtn) {
                                    escReturnBtn.addEventListener('click', function() {
                                        window.close();
                                        if (window.opener && window.opener.fullPageWindow) {
                                            window.opener.fullPageWindow = null;
                                        }
                                    });
                                }
                                
                                // Initialize code editor
                                initializeFullPageCodeEditor();
                            });
                        </script>
                    </body>
                    </html>
                `;
                
                newWindow.document.write(fullPageHTML);
                newWindow.document.close();
                newWindow.focus();
            } else {
                alert('Пожалуйста, разрешите всплывающие окна для этого сайта');
            }
        }
    });
}

// Search functionality
function initializeSearch() {
    console.log('Initializing search functionality...');
    
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    const searchResultsContent = document.getElementById('search-results-content');
    const searchResultsSection = document.getElementById('search-results-section');
    const searchResultsGrid = document.getElementById('search-results-grid');
    const searchResultsCount = document.getElementById('search-results-count');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const exportSearchBtn = document.getElementById('export-search-btn');
    
    if (!searchInput) {
        console.error('Search input not found!');
        return;
    }
    
    let searchTimeout;
    let currentSearchQuery = '';
    
    // Search input event listeners
    searchInput.addEventListener('input', function(e) {
        const query = e.target.value.trim();
        currentSearchQuery = query;
        
        // Clear previous timeout
        clearTimeout(searchTimeout);
        
        if (query.length === 0) {
            hideSearchResults();
            hideSearchResultsSection();
            return;
        }
        
        // Debounce search
        searchTimeout = setTimeout(() => {
            performSearch(query);
        }, 300);
    });
    
    // Handle Enter key press
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = e.target.value.trim();
            if (query.length > 0) {
                performSearch(query);
                hideSearchResults();
                showSearchResultsSection();
            }
        }
    });
    
    // Handle keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        }
        
        // Escape to clear search
        if (e.key === 'Escape' && document.activeElement === searchInput) {
            searchInput.value = '';
            currentSearchQuery = '';
            hideSearchResults();
            hideSearchResultsSection();
        }
    });
    
    // Show search results on focus if there's a query
    searchInput.addEventListener('focus', function() {
        if (currentSearchQuery.length > 0) {
            showSearchResults();
        }
    });
    
    // Hide search results when clicking outside
    document.addEventListener('click', function(e) {
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
            hideSearchResults();
        }
    });
    
    // Clear search functionality
    if (clearSearchBtn) {
        clearSearchBtn.addEventListener('click', function() {
            searchInput.value = '';
            currentSearchQuery = '';
            hideSearchResults();
            hideSearchResultsSection();
            searchInput.focus();
        });
    }
    
    // Export search functionality
    if (exportSearchBtn) {
        exportSearchBtn.addEventListener('click', function() {
            exportSearchResults();
        });
    }
    
    // Function to perform search
    function performSearch(query) {
        console.log('Performing search for:', query);
        
        const results = searchAllContent(query);
        displaySearchResults(results, query);
        displaySearchResultsSection(results, query);
        
        // Update URL with search query
        updateURLWithSearch(query);
        
        if (results.length > 0) {
            showSearchResults();
            showSearchResultsSection();
        } else {
            hideSearchResults();
            showSearchResultsSection();
        }
    }
    
    // Function to search all content
    function searchAllContent(query) {
        const results = [];
        const searchTerm = query.toLowerCase();
        
        // Search in lessons (both static and dynamic)
        const lessonCards = document.querySelectorAll('#cheatsheets .card-hover');
        lessonCards.forEach((card, index) => {
            const title = card.querySelector('h3')?.textContent || '';
            const description = card.querySelector('p')?.textContent || '';
            const category = card.querySelector('span')?.textContent || '';
            const content = card.querySelector('.open-modal-btn')?.getAttribute('data-content') || '';
            
            if (title.toLowerCase().includes(searchTerm) || 
                description.toLowerCase().includes(searchTerm) || 
                category.toLowerCase().includes(searchTerm) ||
                content.toLowerCase().includes(searchTerm)) {
                
                results.push({
                    type: 'lesson',
                    title: title,
                    description: description,
                    category: category,
                    content: content,
                    element: card,
                    relevance: calculateRelevance(searchTerm, title, description, category, content)
                });
            }
        });
        
        // Search in projects
        const projectCards = document.querySelectorAll('#projects .card-hover');
        projectCards.forEach((card, index) => {
            const title = card.querySelector('h3')?.textContent || '';
            const description = card.querySelector('p')?.textContent || '';
            const technologies = card.querySelectorAll('.bg-gray-100, .bg-gray-700');
            const techText = Array.from(technologies).map(tech => tech.textContent).join(' ');
            
            if (title.toLowerCase().includes(searchTerm) || 
                description.toLowerCase().includes(searchTerm) || 
                techText.toLowerCase().includes(searchTerm)) {
                
                results.push({
                    type: 'project',
                    title: title,
                    description: description,
                    technologies: techText,
                    element: card,
                    relevance: calculateRelevance(searchTerm, title, description, techText)
                });
            }
        });
        
        // Search in about section
        const aboutSection = document.querySelector('#about .markdown-content');
        if (aboutSection) {
            const aboutText = aboutSection.textContent || '';
            if (aboutText.toLowerCase().includes(searchTerm)) {
                results.push({
                    type: 'about',
                    title: 'Обо мне',
                    description: 'Информация о разработчике',
                    content: aboutText,
                    element: aboutSection,
                    relevance: calculateRelevance(searchTerm, 'Обо мне', aboutText)
                });
            }
        }
        
        // Sort results by relevance
        results.sort((a, b) => b.relevance - a.relevance);
        
        return results;
    }
    
    // Function to calculate search relevance
    function calculateRelevance(searchTerm, ...texts) {
        let relevance = 0;
        const term = searchTerm.toLowerCase();
        
        texts.forEach(text => {
            if (!text) return;
            const lowerText = text.toLowerCase();
            
            // Exact match gets highest score
            if (lowerText === term) relevance += 100;
            
            // Starts with search term
            else if (lowerText.startsWith(term)) relevance += 50;
            
            // Contains search term
            else if (lowerText.includes(term)) relevance += 25;
            
            // Partial word match
            else if (term.split(' ').some(word => lowerText.includes(word))) relevance += 10;
        });
        
        return relevance;
    }
    
    // Function to display search results in dropdown
    function displaySearchResults(results, query) {
        if (results.length === 0) {
            searchResultsContent.innerHTML = `
                <div class="p-4 text-center text-gray-500 dark:text-gray-400">
                    <i class="fas fa-search text-2xl mb-2"></i>
                    <p>По запросу "${query}" ничего не найдено</p>
                </div>
            `;
            return;
        }
        
        // Show top 5 results in dropdown
        const topResults = results.slice(0, 5);
        searchResultsContent.innerHTML = topResults.map(result => `
            <div class="p-3 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer search-result-item" 
                 data-result-type="${result.type}" 
                 data-result-index="${results.indexOf(result)}">
                <div class="flex items-start space-x-3">
                    <div class="flex-shrink-0 mt-1">
                        <i class="fas ${getResultIcon(result.type)} text-primary-600 dark:text-primary-400"></i>
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                            ${highlightSearchTerm(result.title, query)}
                        </p>
                        <p class="text-xs text-gray-500 dark:text-gray-400 truncate">
                            ${result.type === 'lesson' ? result.category : result.type === 'project' ? 'Проект' : 'Обо мне'}
                        </p>
                        <p class="text-xs text-gray-600 dark:text-gray-300 truncate">
                            ${highlightSearchTerm(result.description, query)}
                        </p>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add click listeners to dropdown results
        const dropdownItems = searchResultsContent.querySelectorAll('.search-result-item');
        dropdownItems.forEach(item => {
            item.addEventListener('click', function() {
                const resultIndex = parseInt(this.getAttribute('data-result-index'));
                const result = results[resultIndex];
                navigateToResult(result);
                hideSearchResults();
            });
        });
    }
    
    // Function to display search results in main section
    function displaySearchResultsSection(results, query) {
        if (results.length === 0) {
            searchResultsCount.innerHTML = `
                <p>По запросу <strong>"${query}"</strong> ничего не найдено</p>
                <p class="mt-2">Попробуйте изменить поисковый запрос или использовать другие ключевые слова.</p>
            `;
            searchResultsGrid.innerHTML = '';
            return;
        }
        
        // Display count
        searchResultsCount.innerHTML = `
            <p>Найдено <strong>${results.length}</strong> результатов по запросу <strong>"${query}"</strong></p>
        `;
        
        // Display results
        searchResultsGrid.innerHTML = results.map(result => `
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden card-hover">
                <div class="p-6">
                    <div class="flex justify-between items-start mb-3">
                        <span class="px-3 py-1 ${getResultBadgeColor(result.type)} text-xs font-medium rounded-full">
                            ${getResultTypeLabel(result.type)}
                        </span>
                        <div class="flex items-center space-x-2">
                            <span class="text-xs text-gray-500 dark:text-gray-400">
                                Релевантность: ${result.relevance}%
                            </span>
                        </div>
                    </div>
                    <h3 class="text-xl font-semibold mb-2">
                        ${highlightSearchTerm(result.title, query)}
                    </h3>
                    <p class="text-gray-600 dark:text-gray-300 mb-4">
                        ${highlightSearchTerm(result.description, query)}
                    </p>
                    ${result.type === 'lesson' ? `
                        <div class="mb-4">
                            <span class="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 text-xs rounded">
                                ${result.category}
                            </span>
                        </div>
                    ` : result.type === 'project' ? `
                        <div class="mb-4">
                            <div class="flex flex-wrap gap-2">
                                ${result.technologies.split(' ').map(tech => 
                                    `<span class="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-xs rounded">${tech}</span>`
                                ).join('')}
                            </div>
                        </div>
                    ` : ''}
                    <div class="flex justify-between items-center">
                        <button class="text-primary-600 dark:text-primary-400 hover:underline view-result-btn"
                                data-result-type="${result.type}" 
                                data-result-index="${results.indexOf(result)}">
                            <i class="fas fa-eye mr-2"></i>Просмотреть
                        </button>
                        <button class="text-gray-500 hover:text-primary-600 dark:hover:text-primary-400 scroll-to-result-btn"
                                data-result-type="${result.type}" 
                                data-result-index="${results.indexOf(result)}">
                            <i class="fas fa-arrow-up mr-2"></i>Перейти к элементу
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        // Add click listeners to result buttons
        const viewButtons = searchResultsGrid.querySelectorAll('.view-result-btn');
        viewButtons.forEach(button => {
            button.addEventListener('click', function() {
                const resultIndex = parseInt(this.getAttribute('data-result-index'));
                const result = results[resultIndex];
                navigateToResult(result);
            });
        });
        
        const scrollButtons = searchResultsGrid.querySelectorAll('.scroll-to-result-btn');
        scrollButtons.forEach(button => {
            button.addEventListener('click', function() {
                const resultIndex = parseInt(this.getAttribute('data-result-index'));
                const result = results[resultIndex];
                scrollToResult(result);
            });
        });
    }
    
    // Function to highlight search terms in text
    function highlightSearchTerm(text, query) {
        if (!text || !query) return text;
        
        const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
        return text.replace(regex, '<mark class="bg-yellow-200 dark:bg-yellow-800 text-black dark:text-white px-1 rounded">$1</mark>');
    }
    
    // Function to get result icon
    function getResultIcon(type) {
        switch (type) {
            case 'lesson': return 'fa-sticky-note';
            case 'project': return 'fa-code';
            case 'about': return 'fa-user';
            default: return 'fa-file';
        }
    }
    
    // Function to get result badge color
    function getResultBadgeColor(type) {
        switch (type) {
            case 'lesson': return 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200';
            case 'project': return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
            case 'about': return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200';
            default: return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
        }
    }
    
    // Function to get result type label
    function getResultTypeLabel(type) {
        switch (type) {
            case 'lesson': return 'Урок';
            case 'project': return 'Проект';
            case 'about': return 'Обо мне';
            default: return 'Элемент';
        }
    }
    
    // Function to navigate to search result
    function navigateToResult(result) {
        switch (result.type) {
            case 'lesson':
                // Open lesson modal
                const lessonBtn = result.element.querySelector('.open-modal-btn');
                if (lessonBtn) {
                    lessonBtn.click();
                }
                break;
            case 'project':
                // Scroll to project
                scrollToResult(result);
                break;
            case 'about':
                // Scroll to about section
                document.querySelector('#about').scrollIntoView({ behavior: 'smooth' });
                break;
        }
    }
    
    // Function to scroll to search result
    function scrollToResult(result) {
        result.element.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
        });
        
        // Add highlight effect
        result.element.style.transition = 'all 0.3s ease';
        result.element.style.transform = 'scale(1.02)';
        result.element.style.boxShadow = '0 10px 25px -5px rgba(0, 0, 0, 0.1)';
        
        setTimeout(() => {
            result.element.style.transform = 'scale(1)';
            result.element.style.boxShadow = '';
        }, 1000);
    }
    
    // Function to show search results dropdown
    function showSearchResults() {
        searchResults.classList.remove('hidden');
    }
    
    // Function to hide search results dropdown
    function hideSearchResults() {
        searchResults.classList.add('hidden');
    }
    
    // Function to show search results section
    function showSearchResultsSection() {
        searchResultsSection.classList.remove('hidden');
        searchResultsSection.scrollIntoView({ behavior: 'smooth' });
    }
    
    // Function to hide search results section
    function hideSearchResultsSection() {
        searchResultsSection.classList.add('hidden');
    }
    
    // Expose search function globally for external use
    window.performGlobalSearch = function(query) {
        const results = searchAllContent(query);
        displaySearchResultsSection(results, query);
        showSearchResultsSection();
        return results;
    };
    
    // Check for search query in URL on page load
    function checkURLSearchQuery() {
        const urlParams = new URLSearchParams(window.location.search);
        const searchQuery = urlParams.get('search');
        if (searchQuery) {
            searchInput.value = searchQuery;
            currentSearchQuery = searchQuery;
            performSearch(searchQuery);
            showSearchResultsSection();
        }
    }
    
    // Initialize URL search check
    checkURLSearchQuery();
    
    // Function to update URL with search query
    function updateURLWithSearch(query) {
        const url = new URL(window.location);
        if (query && query.trim().length > 0) {
            url.searchParams.set('search', query.trim());
        } else {
            url.searchParams.delete('search');
        }
        window.history.replaceState({}, '', url);
    }
    
    // Function to export search results
    function exportSearchResults() {
        if (!currentSearchQuery || currentSearchQuery.length === 0) {
            alert('Нет результатов для экспорта');
            return;
        }
        
        const results = searchAllContent(currentSearchQuery);
        if (results.length === 0) {
            alert('Нет результатов для экспорта');
            return;
        }
        
        // Create export data
        const exportData = {
            searchQuery: currentSearchQuery,
            timestamp: new Date().toISOString(),
            totalResults: results.length,
            results: results.map(result => ({
                type: result.type,
                title: result.title,
                description: result.description,
                category: result.category || result.technologies || 'Обо мне',
                relevance: result.relevance
            }))
        };
        
        // Create and download file
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `search-results-${currentSearchQuery.replace(/[^a-zA-Z0-9]/g, '-')}-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        
        showSuccessMessage('Результаты поиска экспортированы!');
    }
}

// Code Editor Functionality for All Sections
function initializeCodeEditor() {
    console.log('Initializing Code Editor...');
    
    const runCodeBtn = document.getElementById('run-code-btn');
    const saveCodeBtn = document.getElementById('save-code-btn');
    const clearCodeBtn = document.getElementById('clear-code-btn');
    const userCode = document.getElementById('user-code');
    const codeResult = document.getElementById('code-result');

            if (runCodeBtn) {
            runCodeBtn.addEventListener('click', function() {
                const code = userCode.value.trim();
                if (!code) {
                    showResult('Пожалуйста, введите код для выполнения.', 'error');
                    return;
                }

                try {
                    const result = executeCode(code);
                    showResult(result, 'success');
                } catch (error) {
                    showResult(`Ошибка: ${error.message}`, 'error');
                }
            });
        }

    if (saveCodeBtn) {
        saveCodeBtn.addEventListener('click', function() {
            const code = userCode.value;
            if (code.trim()) {
                localStorage.setItem('savedCode', code);
                showResult('Код успешно сохранен!', 'success');
            } else {
                showResult('Нет кода для сохранения.', 'error');
            }
        });
    }

    if (clearCodeBtn) {
        clearCodeBtn.addEventListener('click', function() {
            userCode.value = '';
            codeResult.innerHTML = `
                <div class="text-gray-500 dark:text-gray-400 text-center mt-8">
                    <i class="fas fa-code text-4xl mb-2"></i>
                    <p>Результат выполнения кода появится здесь</p>
                </div>
            `;

        });
    }
    


    // Load saved code if available
    if (userCode) {
        const savedCode = localStorage.getItem('savedCode');
        if (savedCode) {
            userCode.value = savedCode;

        }


    }
}

// Safe code execution function
function executeCode(code) {
    try {
        // Detect programming language
        const language = detectLanguage(code);
        
        // For HTML code, render it directly
        if (language === 'html') {
            return `<div class="bg-green-600 text-white p-4 rounded-lg">
                <div class="flex items-center space-x-2 mb-2">
                    <i class="fas fa-check-circle text-green-200"></i>
                    <span class="font-medium">Результат</span>
                </div>
                <div class="bg-gray-800 p-3 rounded mt-2">
                    ${code}
                </div>
            </div>`;
        }

        // For JavaScript code, try to execute it
        if (language === 'javascript') {
            // Create a function to capture console output
            let output = '';
            const originalLog = console.log;
            console.log = (...args) => {
                output += args.join(' ') + '\n';
            };

            // Measure execution time
            const startTime = performance.now();
            
            try {
                // Execute the code
                eval(code);
                
                const endTime = performance.now();
                const executionTime = (endTime - startTime).toFixed(2);
                
                // Restore console.log
                console.log = originalLog;
                
                const timeInfo = `⏱️ Время выполнения: ${executionTime}ms\n\n`;
                return timeInfo + (output || 'Код выполнен успешно!');
            } catch (error) {
                // Restore console.log
                console.log = originalLog;
                throw error;
            }
        }

        // For other languages, show with syntax highlighting
        const languageColors = {
            'css': 'bg-purple-50 dark:bg-purple-900/20 text-purple-800 dark:text-purple-200',
            'sql': 'bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200',
            'python': 'bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-200',
            'git': 'bg-orange-50 dark:bg-orange-900/20 text-orange-800 dark:text-orange-200',
            'react': 'bg-cyan-50 dark:bg-cyan-900/20 text-cyan-800 dark:text-cyan-200',
            'typescript': 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-800 dark:text-indigo-200',
            'nextjs': 'bg-gray-50 dark:bg-gray-900/20 text-gray-800 dark:text-gray-200'
        };
        
        const colorClass = languageColors[language] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
        
        return `<pre class="${colorClass} p-4 rounded overflow-x-auto"><code class="text-sm">${code}</code></pre>`;
    } catch (error) {
        throw new Error(error.message);
    }
}

// Function to detect programming language
function detectLanguage(code) {
    const trimmedCode = code.trim();
    
    // HTML detection - check for HTML tags
    if (trimmedCode.includes('<') && trimmedCode.includes('>')) {
        return 'html';
    }
    
    // JavaScript detection
    if (trimmedCode.includes('console.log') || trimmedCode.includes('function') || trimmedCode.includes('var ') || 
        trimmedCode.includes('let ') || trimmedCode.includes('const ') || trimmedCode.includes('if') || 
        trimmedCode.includes('for ') || trimmedCode.includes('while ') || trimmedCode.includes('=>') ||
        trimmedCode.includes('import ') || trimmedCode.includes('export ') || trimmedCode.includes('React')) {
        return 'javascript';
    }
    
    // CSS detection
    if (trimmedCode.includes('{') && trimmedCode.includes('}') && 
        (trimmedCode.includes(':') || trimmedCode.includes(';'))) {
        return 'css';
    }
    
    // SQL detection
    if (trimmedCode.toLowerCase().includes('select') || trimmedCode.toLowerCase().includes('from') || 
        trimmedCode.toLowerCase().includes('where') || trimmedCode.toLowerCase().includes('insert') ||
        trimmedCode.toLowerCase().includes('update') || trimmedCode.toLowerCase().includes('delete')) {
        return 'sql';
    }
    
    // Python detection
    if (trimmedCode.includes('def ') || trimmedCode.includes('import ') || trimmedCode.includes('print(') ||
        trimmedCode.includes('if __name__') || trimmedCode.includes('class ') || trimmedCode.includes(':')) {
        return 'python';
    }
    
    // Git detection
    if (trimmedCode.startsWith('git ') || trimmedCode.includes('commit') || trimmedCode.includes('branch') ||
        trimmedCode.includes('merge') || trimmedCode.includes('push') || trimmedCode.includes('pull')) {
        return 'git';
    }
    
    // React detection
    if (trimmedCode.includes('import React') || trimmedCode.includes('useState') || trimmedCode.includes('useEffect') ||
        trimmedCode.includes('return (') || trimmedCode.includes('jsx') || trimmedCode.includes('tsx')) {
        return 'react';
    }
    
    // TypeScript detection
    if (trimmedCode.includes(': string') || trimmedCode.includes(': number') || trimmedCode.includes(': boolean') ||
        trimmedCode.includes('interface ') || trimmedCode.includes('type ') || trimmedCode.includes('enum ')) {
        return 'typescript';
    }
    
    // Next.js detection
    if (trimmedCode.includes('next/') || trimmedCode.includes('getServerSideProps') || 
        trimmedCode.includes('getStaticProps') || trimmedCode.includes('pages/')) {
        return 'nextjs';
    }
    
    // Default to HTML if no specific language detected
    return 'html';
}








// Show result in the result area
function showResult(content, type = 'success') {
    const codeResult = document.getElementById('code-result');
    if (!codeResult) return;

    if (type === 'success' && (content.includes('<div') || content.includes('<pre'))) {
        // For HTML content, render it directly
        codeResult.innerHTML = content;
    } else {
        // For text content, show with styling
        if (type === 'success') {
            // Green success box with checkmark, like in the second photo
            codeResult.innerHTML = `
                <div class="bg-green-600 text-white p-4 rounded-lg">
                    <div class="flex items-center space-x-2 mb-2">
                        <i class="fas fa-check-circle text-green-200"></i>
                        <span class="font-medium">Результат</span>
                    </div>
                    <div class="bg-gray-800 p-3 rounded mt-2">
                        <div class="whitespace-pre-wrap">${content}</div>
                    </div>
                </div>
            `;
        } else {
            // Error styling
            codeResult.innerHTML = `
                <div class="bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 p-4 rounded-lg border border-current">
                    <div class="flex items-center space-x-2 mb-2">
                        <i class="fas fa-exclamation-triangle"></i>
                        <span class="font-medium">Ошибка</span>
                    </div>
                    <div class="whitespace-pre-wrap">${content}</div>
                </div>
            `;
        }
    }
}

// Get example code based on category and title
function getExampleCode(category, title) {
    const examples = {
        'HTML': `<h1>Привет, мир!</h1>
<p>Это мой первый HTML документ.</p>
<div>
    <h2>Заголовок второго уровня</h2>
    <p>Параграф с текстом.</p>
</div>`,
        'JavaScript': `// Пример JavaScript кода
function greet(name) {
    return "Привет, " + name + "!";
}

console.log(greet("Мир"));

// Массив и его методы
const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(n => n * 2);
console.log("Удвоенные числа:", doubled);`,
        'React': `import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <h2>Счетчик: {count}</h2>
            <button onClick={() => setCount(count + 1)}>
                Увеличить
            </button>
            <button onClick={() => setCount(count - 1)}>
                Уменьшить
            </button>
        </div>
    );
}`,
        'CSS': `.container {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background: linear-gradient(45deg, #667eea, #764ba2);
}

.card {
    background: white;
    padding: 2rem;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    text-align: center;
}

.button {
    background: #667eea;
    color: white;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.button:hover {
    background: #5a6fd8;
    transform: translateY(-2px);
}`,
        'Databases': `-- Пример SQL запроса для получения пользователей
SELECT 
    u.id,
    u.username,
    u.email,
    u.created_at,
    COUNT(p.id) as posts_count
FROM users u
LEFT JOIN posts p ON u.id = p.user_id
WHERE u.is_active = true
GROUP BY u.id, u.username, u.email, u.created_at
HAVING posts_count > 0
ORDER BY u.created_at DESC
LIMIT 10;`,
        'Python': `# Пример Python кода
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

# Вычисляем первые 10 чисел Фибоначчи
for i in range(10):
    print(f"F({i}) = {fibonacci(i)}")

# Работа со списками
numbers = [1, 2, 3, 4, 5]
squared = [x**2 for x in numbers]
print("Квадраты чисел:", squared)`,
        'Git': `# Основные команды Git

# Инициализация репозитория
git init

# Добавление файлов в индекс
git add .

# Создание коммита
git commit -m "Initial commit"

# Проверка статуса
git status

# Просмотр истории коммитов
git log --oneline

# Создание новой ветки
git branch feature-branch

# Переключение на ветку
git checkout feature-branch`,
        'Nextjs': `// Пример Next.js компонента
import { useState, useEffect } from 'react';

export default function HomePage() {
    const [data, setData] = useState(null);
    
    useEffect(() => {
        fetch('/api/data')
            .then(res => res.json())
            .then(data => setData(data));
    }, []);
    
    return (
        <div>
            <h1>Добро пожаловать в Next.js</h1>
            {data && <p>Данные загружены: {data.message}</p>}
        </div>
    );
}`,
        'TypeScript': `// Пример TypeScript кода
interface User {
    id: number;
    name: string;
    email: string;
    age?: number;
}

function createUser(userData: Partial<User>): User {
    return {
        id: Date.now(),
        name: userData.name || 'Anonymous',
        email: userData.email || '',
        age: userData.age
    };
}

const newUser = createUser({ name: 'Иван', email: 'ivan@example.com' });
console.log('Новый пользователь:', newUser);`
    };

    // Return specific example based on title if available
    if (title && title.includes('Heading')) {
        return `<h1>Главный заголовок</h1>
<h2>Заголовок второго уровня</h2>
<h3>Заголовок третьего уровня</h3>
<p>Это параграф текста. Здесь может быть любой текст.</p>
<p>Еще один параграф для демонстрации.</p>`;
    }
    
    if (title && title.includes('переход на страницу')) {
        return `// JavaScript код для пагинации карточек товаров
const productCards = document.querySelectorAll('.product-card');
const paginationSection = document.querySelector('.pagination-section');

if (!productCards.length || !paginationSection) {
    return;
}

const itemsPerPage = 12;
const totalPages = Math.max(1, Math.ceil(productCards.length / itemsPerPage));

// Находим элементы пагинации
const paginationSpans = paginationSection.querySelectorAll('span');
const arrowNext = paginationSection.querySelector('.fa-arrow-right').parentElement;
const numberButtons = Array.from(paginationSpans).filter(span => 
    !span.classList.contains('fa-arrow-right')
);

// Показываем только нужные товары
function showPage(page) {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    
    productCards.forEach((card, index) => {
        if (index >= start && index < end) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// Показываем первую страницу
showPage(1);`;
    }

    // Return category-specific example or default
    return examples[category] || examples['HTML'];
}

// File handling functions
function initializeFileHandling() {
    const fileInput = document.getElementById('project-file');
    const filePreview = document.getElementById('file-preview');
    const removeFileBtn = document.getElementById('remove-file');
    
    if (fileInput) {
        fileInput.addEventListener('change', handleFileSelect);
    }
    
    if (removeFileBtn) {
        removeFileBtn.addEventListener('click', removeSelectedFile);
    }
}

function handleFileSelect(event) {
    // File handling removed - no preview needed
}





function getSelectedFileData() {
    const fileInput = document.getElementById('project-file');
    if (fileInput && fileInput.files[0]) {
        const file = fileInput.files[0];
        return new Promise((resolve) => {
            const reader = new FileReader();
            reader.onload = function(e) {
                resolve({
                    name: file.name,
                    size: file.size,
                    type: file.type,
                    lastModified: file.lastModified,
                    data: e.target.result // base64 data
                });
            };
            reader.readAsDataURL(file);
        });
    }
    return Promise.resolve(null);
}



function getProjectImageSrc(projectData) {
    if (projectData.file && projectData.file.type && projectData.file.type.startsWith('image/') && projectData.file.data) {
        return projectData.file.data;
    }
    return 'images/project.jpg';
}

// Simple Lesson Management
document.addEventListener('DOMContentLoaded', function() {
    console.log('Инициализация управления уроками...');
    
    // Edit lesson functionality
    document.addEventListener('click', function(e) {
        const editBtn = e.target.closest('button');
        if (editBtn && editBtn.querySelector('.fa-edit')) {
            e.preventDefault();
            const lessonCard = editBtn.closest('.bg-white, .dark\\:bg-gray-800');
            if (lessonCard) {
                openEditModal(lessonCard);
            }
        }
    });
    
    // Delete lesson functionality
    document.addEventListener('click', function(e) {
        const deleteBtn = e.target.closest('button');
        if (deleteBtn && deleteBtn.querySelector('.fa-trash')) {
            e.preventDefault();
            const lessonCard = deleteBtn.closest('.bg-white, .dark\\:bg-gray-800');
            if (lessonCard) {
                openDeleteModal(lessonCard);
            }
        }
    });
    
    // Modal event handlers
    setupModalEvents();
});

function openEditModal(lessonCard) {
    const title = lessonCard.querySelector('h3').textContent;
    const description = lessonCard.querySelector('p').textContent;
    const category = lessonCard.querySelector('span').textContent;
    const date = lessonCard.querySelector('.text-sm span').textContent;
    
    // Get content from open button
    const openBtn = lessonCard.querySelector('.open-modal-btn');
    const content = openBtn ? openBtn.dataset.content : '';
    
    // Populate form
    document.getElementById('edit-lesson-title').value = title;
    document.getElementById('edit-lesson-description').value = description;
    document.getElementById('edit-lesson-category').value = category;
    document.getElementById('edit-lesson-content').value = content;
    document.getElementById('edit-modal-date').textContent = date;
    document.getElementById('edit-modal-category').textContent = category;
    
    // Update category tag color
    updateEditModalCategoryTag(category);
    
    // Show modal
    document.getElementById('edit-lesson-modal').classList.remove('hidden');
    document.getElementById('edit-lesson-modal').classList.add('flex');
    document.body.style.overflow = 'hidden';
    
    // Store reference to current card
    window.currentEditingCard = lessonCard;
}

function closeEditModal() {
    document.getElementById('edit-lesson-modal').classList.add('hidden');
    document.getElementById('edit-lesson-modal').classList.remove('flex');
    document.body.style.overflow = 'auto';
    window.currentEditingCard = null;
    
    // Reset form
    document.getElementById('edit-lesson-form').reset();
}

function openDeleteModal(lessonCard) {
    window.currentDeletingCard = lessonCard;
    
    document.getElementById('delete-confirmation-modal').classList.remove('hidden');
    document.getElementById('delete-confirmation-modal').classList.add('flex');
    document.body.style.overflow = 'hidden';
}

function closeDeleteModal() {
    document.getElementById('delete-confirmation-modal').classList.add('hidden');
    document.getElementById('delete-confirmation-modal').classList.remove('flex');
    document.body.style.overflow = 'auto';
    window.currentDeletingCard = null;
}

function updateEditModalCategoryTag(category) {
    const categoryTag = document.getElementById('edit-modal-category');
    categoryTag.textContent = category;
    
    // Remove existing color classes
    categoryTag.className = 'px-3 py-1 text-xs font-medium rounded-full';
    
    // Add appropriate color classes
    const colorMap = {
        'HTML': 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
        'JavaScript': 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
        'React': 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
        'Databases': 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
        'Python': 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200',
        'Nextjs': 'bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200',
        'Git': 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    };
    
    const colors = colorMap[category] || 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200';
    categoryTag.classList.add(...colors.split(' '));
}

function handleEditSubmit(e) {
    e.preventDefault();
    
    if (!window.currentEditingCard) return;
    
    const title = document.getElementById('edit-lesson-title').value;
    const description = document.getElementById('edit-lesson-description').value;
    const category = document.getElementById('edit-lesson-category').value;
    const content = document.getElementById('edit-lesson-content').value;
    
    // Update the lesson card
    updateLessonCard(window.currentEditingCard, { title, description, category, content });
    
    // Update date
    const currentDate = new Date().toLocaleDateString('ru-RU');
    window.currentEditingCard.querySelector('.text-sm span').textContent = `Обновлено: ${currentDate}`;
    
    // Save to localStorage
    saveLessonData(window.currentEditingCard, { title, description, category, content, date: currentDate });
    
    closeEditModal();
    showNotification('Урок успешно обновлен!', 'success');
}

function updateLessonCard(lessonCard, data) {
    // Update title
    lessonCard.querySelector('h3').textContent = data.title;
    
    // Update description
    lessonCard.querySelector('p').textContent = data.description;
    
    // Update category tag
    const categoryTag = lessonCard.querySelector('span');
    categoryTag.textContent = data.category;
    updateCardCategoryTag(categoryTag, data.category);
    
    // Update open button data
    const openBtn = lessonCard.querySelector('.open-modal-btn');
    if (openBtn) {
        openBtn.dataset.title = data.title;
        openBtn.dataset.category = data.category;
        openBtn.dataset.content = data.content;
    }
    
    // Update favorite button data
    const favoriteBtn = lessonCard.querySelector('.favorite-heart');
    if (favoriteBtn) {
        favoriteBtn.dataset.title = data.title;
        favoriteBtn.dataset.category = data.category;
        favoriteBtn.dataset.description = data.description;
    }
}

function updateCardCategoryTag(categoryTag, category) {
    categoryTag.className = 'px-3 py-1 text-xs font-medium rounded-full';
    
    const colorMap = {
        'HTML': 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200',
        'JavaScript': 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200',
        'React': 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200',
        'Databases': 'bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200',
        'Python': 'bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200',
        'Nextjs': 'bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200',
        'Git': 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
    };
    
    const colors = colorMap[category] || 'bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200';
    categoryTag.classList.add(...colors.split(' '));
}

function handleDeleteConfirm() {
    if (!window.currentDeletingCard) return;
    
    // Remove from localStorage
    removeLessonData(window.currentDeletingCard);
    
    // Animate removal
    window.currentDeletingCard.style.transition = 'all 0.3s ease';
    window.currentDeletingCard.style.transform = 'scale(0.8)';
    window.currentDeletingCard.style.opacity = '0';
    
    setTimeout(() => {
        window.currentDeletingCard.remove();
        closeDeleteModal();
        showNotification('Урок успешно удален!', 'success');
    }, 300);
}

function saveLessonData(lessonCard, data) {
    const lessons = JSON.parse(localStorage.getItem('frondex-lessons') || '[]');
    const title = lessonCard.querySelector('h3').textContent;
    
    // Find existing lesson or add new one
    const existingIndex = lessons.findIndex(l => l.title === title);
    if (existingIndex !== -1) {
        lessons[existingIndex] = { ...lessons[existingIndex], ...data };
    } else {
        lessons.push({ ...data, title });
    }
    
    localStorage.setItem('frondex-lessons', JSON.stringify(lessons));
}

function removeLessonData(lessonCard) {
    const lessons = JSON.parse(localStorage.getItem('frondex-lessons') || '[]');
    const title = lessonCard.querySelector('h3').textContent;
    
    const filteredLessons = lessons.filter(l => l.title !== title);
    localStorage.setItem('frondex-lessons', JSON.stringify(filteredLessons));
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 px-6 py-3 rounded-lg shadow-lg transition-all duration-300 transform translate-x-full`;
    
    const colors = {
        'success': 'bg-green-500 text-white',
        'error': 'bg-red-500 text-white',
        'info': 'bg-blue-500 text-white'
    };
    
    notification.className += ` ${colors[type] || colors.info}`;
    
    notification.innerHTML = `
        <div class="flex items-center space-x-2">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.remove('translate-x-full'), 100);
    setTimeout(() => {
        notification.classList.add('translate-x-full');
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function setupModalEvents() {
    // Edit modal events
    const editModal = document.getElementById('edit-lesson-modal');
    const closeEditModal = document.getElementById('close-edit-modal');
    const cancelEditLesson = document.getElementById('cancel-edit-lesson');
    const editLessonForm = document.getElementById('edit-lesson-form');
    
    if (closeEditModal) {
        closeEditModal.addEventListener('click', closeEditModal);
    }
    
    if (cancelEditLesson) {
        cancelEditLesson.addEventListener('click', closeEditModal);
    }
    
    if (editLessonForm) {
        editLessonForm.addEventListener('submit', handleEditSubmit);
    }
    
    // Delete modal events
    const deleteModal = document.getElementById('delete-confirmation-modal');
    const cancelDelete = document.getElementById('cancel-delete');
    const confirmDelete = document.getElementById('confirm-delete');
    
    if (cancelDelete) {
        cancelDelete.addEventListener('click', closeDeleteModal);
    }
    
    if (confirmDelete) {
        confirmDelete.addEventListener('click', handleDeleteConfirm);
    }
    
    // Close modals when clicking outside
    if (editModal) {
        editModal.addEventListener('click', (e) => {
            if (e.target === editModal) closeEditModal();
        });
    }
    
    if (deleteModal) {
        deleteModal.addEventListener('click', (e) => {
            if (e.target === deleteModal) closeDeleteModal();
        });
    }
    
    // Close modals with ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeEditModal();
            closeDeleteModal();
        }
    });
}

// This function is already defined above, removing duplicate

function applySavedLessonData(lessonData) {
    const lessonCards = document.querySelectorAll('.bg-white.dark\\:bg-gray-800');
    
    lessonCards.forEach(card => {
        const titleElement = card.querySelector('h3');
        if (titleElement && titleElement.textContent === lessonData.title) {
            updateLessonCard(card, lessonData);
            
            if (lessonData.date) {
                const dateElement = card.querySelector('.text-sm span');
                if (dateElement) {
                    dateElement.textContent = `Обновлено: ${lessonData.date}`;
                }
            }
        }
    });
}

// Apply colorful styles to lesson categories
function applyColorfulCategories() {
    const categoryTags = document.querySelectorAll('.bg-primary-100, .bg-green-100, .bg-yellow-100, .bg-purple-100, .bg-indigo-100, .bg-pink-100, .bg-red-100');
    
    categoryTags.forEach(tag => {
        const categoryText = tag.textContent.trim();
        const categoryClass = getCategoryClass(categoryText);
        
        if (categoryClass) {
            // Remove existing color classes
            tag.className = 'px-3 py-1 text-xs font-medium rounded-full lesson-category';
            // Add new colorful class
            tag.classList.add(categoryClass);
        }
    });
}

function getCategoryClass(categoryText) {
    const categoryMap = {
        'HTML': 'category-html',
        'JavaScript': 'category-javascript',
        'React': 'category-react',
        'Databases': 'category-databases',
        'Python': 'category-python',
        'Nextjs': 'category-nextjs',
        'Git': 'category-git',
        'TypeScript': 'category-typescript',
        'Docker': 'category-docker',
        'Testing': 'category-testing',
        'Vue.js': 'category-vuejs',
        'GraphQL': 'category-graphql',
        'Webpack': 'category-webpack',
        'Sass': 'category-sass',
        'Redux': 'category-redux',
        'MongoDB': 'category-mongodb',
        'CI/CD': 'category-cicd',
        'Security': 'category-security',
        'Performance': 'category-performance',
        'SEO': 'category-seo',
        'PWA': 'category-pwa',
        'Accessibility': 'category-accessibility',
        'Microservices': 'category-microservices',
        'Machine Learning': 'category-ml',
        'Docker Compose': 'category-docker',
        'CI/CD пайплайны': 'category-cicd',
        'Безопасность веб-приложений': 'category-security',
        'Оптимизация производительности': 'category-performance',
        'SEO оптимизация': 'category-seo',
        'Progressive Web Apps': 'category-pwa',
        'Доступность веб-сайтов': 'category-accessibility',
        'Микросервисная архитектура': 'category-microservices',
        'Машинное обучение в вебе': 'category-ml'
    };
    
    return categoryMap[categoryText] || null;
}

// Apply colors when page loads
document.addEventListener('DOMContentLoaded', function() {
    applyColorfulCategories();
});

// Apply colors when page is fully loaded (handled in main initialization)

// Apply colors after a short delay to ensure all elements are rendered
setTimeout(applyColorfulCategories, 1000);

// Image Upload Functionality
function initializeImageUpload() {
    console.log('Initializing Image Upload...');
    
    const imageUploadBtn = document.getElementById('image-upload-btn');
    const imageFileInput = document.getElementById('image-file-input');
    const imagePreviewContainer = document.getElementById('image-preview-container');
    const imagePreview = document.getElementById('image-preview');
    const imageUploadPlaceholder = document.getElementById('image-upload-placeholder');
    const removeImageBtn = document.getElementById('remove-image-btn');
    
    if (imageUploadBtn && imageFileInput) {
        // Show image upload section when modal opens
        const modal = document.getElementById('item-modal');
        if (modal) {
            const observer = new MutationObserver(function(mutations) {
                mutations.forEach(function(mutation) {
                    if (mutation.type === 'attributes' && mutation.attributeName === 'class') {
                        if (!modal.classList.contains('hidden')) {
                            const imageUploadSection = document.getElementById('image-upload-section');
                            if (imageUploadSection) {
                                imageUploadSection.classList.remove('hidden');
                            }
                        }
                    }
                });
            });
            
            observer.observe(modal, { attributes: true });
        }
        
        // Handle image upload button click
        imageUploadBtn.addEventListener('click', function() {
            imageFileInput.click();
        });
        
        // Handle file selection
        imageFileInput.addEventListener('change', function(event) {
            const file = event.target.files[0];
            if (file && file.type.startsWith('image/')) {
                const reader = new FileReader();
                
                reader.onload = function(e) {
                    imagePreview.src = e.target.result;
                    imagePreviewContainer.classList.remove('hidden');
                    imageUploadPlaceholder.classList.add('hidden');
                    
                    // Save image to localStorage for this lesson
                    const lessonTitle = document.getElementById('modal-title')?.textContent || 'default';
                    const imageData = {
                        src: e.target.result,
                        timestamp: Date.now(),
                        lessonTitle: lessonTitle
                    };
                    localStorage.setItem(`lesson_image_${lessonTitle}`, JSON.stringify(imageData));
                };
                
                reader.readAsDataURL(file);
            } else {
                alert('Пожалуйста, выберите файл изображения.');
            }
        });
        
        // Handle remove image button
        if (removeImageBtn) {
            removeImageBtn.addEventListener('click', function() {
                imagePreviewContainer.classList.add('hidden');
                imageUploadPlaceholder.classList.remove('hidden');
                imageFileInput.value = '';
                
                // Remove image from localStorage
                const lessonTitle = document.getElementById('modal-title')?.textContent || 'default';
                localStorage.removeItem(`lesson_image_${lessonTitle}`);
            });
        }
        
        // Load saved image when modal opens
        function loadSavedImage() {
            const lessonTitle = document.getElementById('modal-title')?.textContent || 'default';
            const savedImageData = localStorage.getItem(`lesson_image_${lessonTitle}`);
            
            if (savedImageData) {
                try {
                    const imageData = JSON.parse(savedImageData);
                    imagePreview.src = imageData.src;
                    imagePreviewContainer.classList.remove('hidden');
                    imageUploadPlaceholder.classList.add('hidden');
                } catch (error) {
                    console.error('Ошибка при загрузке сохраненного изображения:', error);
                }
            } else {
                // Reset to default state
                imagePreviewContainer.classList.add('hidden');
                imageUploadPlaceholder.classList.remove('hidden');
            }
        }
        
        // Load saved image when modal content changes
        const modalTitle = document.getElementById('modal-title');
        if (modalTitle) {
            const observer = new MutationObserver(function(mutations) {
                mutations.forEach(function(mutation) {
                    if (mutation.type === 'childList' || mutation.type === 'characterData') {
                        setTimeout(loadSavedImage, 100); // Small delay to ensure modal is fully loaded
                    }
                });
            });
            
            observer.observe(modalTitle, { childList: true, characterData: true });
        }
    }
}

// Initialize image upload when page loads
document.addEventListener('DOMContentLoaded', function() {
    initializeImageUpload();
    initializeShareModal();
});

// Share Modal Functionality
function initializeShareModal() {
    console.log('Initializing Share Modal...');
    
    const shareBtn = document.getElementById('share-btn');
    const shareModal = document.getElementById('share-modal');
    const closeShareModal = document.getElementById('close-share-modal');
    const shareLink = document.getElementById('share-link');
    const copyLinkBtn = document.getElementById('copy-link-btn');
    const shareCodeBtn = document.getElementById('share-code-btn');
    const downloadCodeBtn = document.getElementById('download-code-btn');
    const shareImageBtn = document.getElementById('share-image-btn');
    const downloadImageBtn = document.getElementById('download-image-btn');
    const shareTelegram = document.getElementById('share-telegram');
    const shareVk = document.getElementById('share-vk');
    const shareWhatsapp = document.getElementById('share-whatsapp');
    const downloadQrBtn = document.getElementById('download-qr-btn');
    const nativeShareSection = document.getElementById('native-share-section');
    const nativeShareBtn = document.getElementById('native-share-btn');
    
    if (shareBtn && shareModal) {
        // Open share modal
        shareBtn.addEventListener('click', function() {
            // Generate current lesson URL
            const modalTitle = document.getElementById('modal-title')?.textContent || 'Урок';
            const modalCategory = document.getElementById('modal-category')?.textContent || 'Категория';
            const currentUrl = window.location.href;
            const lessonUrl = `${currentUrl}#lesson=${encodeURIComponent(modalTitle)}&category=${encodeURIComponent(modalCategory)}`;
            
            shareLink.value = lessonUrl;
            shareModal.classList.remove('hidden');
            shareModal.classList.add('share-modal-fade-in');
            
            // Check for native share API support
            if (nativeShareSection && nativeShareBtn) {
                if (navigator.share) {
                    nativeShareSection.classList.remove('hidden');
                } else {
                    nativeShareSection.classList.add('hidden');
                }
            }
            
            // Generate QR code
            generateQRCode(lessonUrl);
        });
        
        // Close share modal
        if (closeShareModal) {
            closeShareModal.addEventListener('click', function() {
                shareModal.classList.add('share-modal-fade-out');
                setTimeout(() => {
                    shareModal.classList.add('hidden');
                    shareModal.classList.remove('share-modal-fade-in', 'share-modal-fade-out');
                }, 200);
            });
        }
        
        // Close modal when clicking outside
        shareModal.addEventListener('click', function(e) {
            if (e.target === shareModal) {
                shareModal.classList.add('share-modal-fade-out');
                setTimeout(() => {
                    shareModal.classList.add('hidden');
                    shareModal.classList.remove('share-modal-fade-in', 'share-modal-fade-out');
                }, 200);
            }
        });
        
        // Close modal with ESC key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && !shareModal.classList.contains('hidden')) {
                shareModal.classList.add('share-modal-fade-out');
                setTimeout(() => {
                    shareModal.classList.add('hidden');
                    shareModal.classList.remove('share-modal-fade-in', 'share-modal-fade-out');
                }, 200);
            }
        });
        
        // Copy link functionality
        if (copyLinkBtn) {
            copyLinkBtn.addEventListener('click', function() {
                const linkText = shareLink.value;
                
                // Try modern clipboard API first
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(linkText).then(function() {
                        showNotification('Ссылка скопирована в буфер обмена!', 'success');
                                            }).catch(function() {
                            // Fallback to old method
                            fallbackCopyTextToClipboard(linkText, 'Ссылка скопирована в буфер обмена!');
                        });
                } else {
                    // Fallback for older browsers
                    fallbackCopyTextToClipboard(linkText, 'Ссылка скопирована в буфер обмена!');
                }
            });
        }
        
        // Share code functionality
        if (shareCodeBtn) {
            shareCodeBtn.addEventListener('click', function() {
                const userCode = document.getElementById('user-code')?.value || '';
                if (userCode.trim()) {
                    // Try modern clipboard API first
                    if (navigator.clipboard && navigator.clipboard.writeText) {
                        navigator.clipboard.writeText(userCode).then(function() {
                            showNotification('Код скопирован в буфер обмена!', 'success');
                        }).catch(function() {
                            // Fallback to old method
                            fallbackCopyTextToClipboard(userCode, 'Код скопирован в буфер обмена!');
                        });
                    } else {
                        // Fallback for older browsers
                        fallbackCopyTextToClipboard(userCode, 'Код скопирован в буфер обмена!');
                    }
                } else {
                    showNotification('Нет кода для копирования', 'warning');
                }
            });
        }
        
        // Download code functionality
        if (downloadCodeBtn) {
            downloadCodeBtn.addEventListener('click', function() {
                const userCode = document.getElementById('user-code')?.value || '';
                const modalTitle = document.getElementById('modal-title')?.textContent || 'lesson';
                
                if (userCode.trim()) {
                    downloadFile(userCode, `${modalTitle}_code.txt`, 'text/plain');
                    showNotification('Код скачан как файл!', 'success');
                } else {
                    showNotification('Нет кода для скачивания', 'warning');
                }
            });
        }
        
        // Share image functionality
        if (shareImageBtn) {
            shareImageBtn.addEventListener('click', function() {
                const imagePreview = document.getElementById('image-preview');
                if (imagePreview && imagePreview.src && !imagePreview.classList.contains('hidden')) {
                    // Copy image to clipboard (modern browsers)
                    if (navigator.clipboard && navigator.clipboard.write) {
                        // For data URLs, convert to blob first
                        if (imagePreview.src.startsWith('data:')) {
                            // Convert data URL to blob
                            fetch(imagePreview.src)
                                .then(res => res.blob())
                                .then(blob => {
                                    const item = new ClipboardItem({ [blob.type]: blob });
                                    return navigator.clipboard.write([item]);
                                })
                                .then(() => {
                                    showNotification('Изображение скопировано в буфер обмена!', 'success');
                                })
                                .catch(() => {
                                    showNotification('Не удалось скопировать изображение', 'error');
                                });
                        } else {
                            // For regular URLs
                            fetch(imagePreview.src)
                                .then(res => res.blob())
                                .then(blob => {
                                    const item = new ClipboardItem({ [blob.type]: blob });
                                    return navigator.clipboard.write([item]);
                                })
                                .then(() => {
                                    showNotification('Изображение скопировано в буфер обмена!', 'success');
                                })
                                .catch(() => {
                                    showNotification('Не удалось скопировать изображение', 'error');
                                });
                        }
                    } else {
                        showNotification('Копирование изображений не поддерживается в вашем браузере', 'warning');
                    }
                } else {
                    showNotification('Нет изображения для копирования', 'warning');
                }
            });
        }
        
        // Download image functionality
        if (downloadImageBtn) {
            downloadImageBtn.addEventListener('click', function() {
                const imagePreview = document.getElementById('image-preview');
                if (imagePreview && imagePreview.src && !imagePreview.classList.contains('hidden')) {
                    const modalTitle = document.getElementById('modal-title')?.textContent || 'lesson';
                    
                    // For data URLs, we can download directly
                    if (imagePreview.src.startsWith('data:')) {
                        downloadFile(imagePreview.src, `${modalTitle}_image.png`, 'image/png');
                        showNotification('Изображение скачано!', 'success');
                    } else {
                        // For other URLs, fetch and then download
                        fetch(imagePreview.src)
                            .then(response => response.blob())
                            .then(blob => {
                                const url = URL.createObjectURL(blob);
                                const link = document.createElement('a');
                                link.href = url;
                                link.download = `${modalTitle}_image.png`;
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                                URL.revokeObjectURL(url);
                                showNotification('Изображение скачано!', 'success');
                            })
                            .catch(() => {
                                showNotification('Ошибка при скачивании изображения', 'error');
                            });
                    }
                } else {
                    showNotification('Нет изображения для скачивания', 'warning');
                }
            });
        }
        
        // Social media sharing
        if (shareTelegram) {
            shareTelegram.addEventListener('click', function() {
                const text = `Проверьте этот урок: ${shareLink.value}`;
                const telegramUrl = `https://t.me/share/url?url=${encodeURIComponent(shareLink.value)}&text=${encodeURIComponent(text)}`;
                window.open(telegramUrl, '_blank');
            });
        }
        
        if (shareVk) {
            shareVk.addEventListener('click', function() {
                const text = `Проверьте этот урок: ${shareLink.value}`;
                const vkUrl = `https://vk.com/share.php?url=${encodeURIComponent(shareLink.value)}&title=${encodeURIComponent(document.getElementById('modal-title')?.textContent || 'Урок')}&description=${encodeURIComponent(text)}`;
                window.open(vkUrl, '_blank');
            });
        }
        
        if (shareWhatsapp) {
            shareWhatsapp.addEventListener('click', function() {
                const text = `Проверьте этот урок: ${shareLink.value}`;
                const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
                window.open(whatsappUrl, '_blank');
            });
        }
        
        // Native Share API functionality
        if (nativeShareBtn && navigator.share) {
            nativeShareBtn.addEventListener('click', function() {
                const modalTitle = document.getElementById('modal-title')?.textContent || 'Урок';
                const modalCategory = document.getElementById('modal-category')?.textContent || 'Категория';
                const userCode = document.getElementById('user-code')?.value || '';
                
                const shareData = {
                    title: modalTitle,
                    text: `Урок "${modalTitle}" из категории "${modalCategory}" на Фрондекс${userCode ? '\n\nКод:\n' + userCode : ''}`,
                    url: shareLink.value
                };
                
                if (navigator.canShare && navigator.canShare(shareData)) {
                    navigator.share(shareData)
                        .then(() => {
                            showNotification('Успешно поделились!', 'success');
                        })
                        .catch((error) => {
                            if (error.name !== 'AbortError') {
                                showNotification('Ошибка при попытке поделиться', 'error');
                            }
                        });
                } else {
                    showNotification('Нативное API шаринга не поддерживается', 'warning');
                }
            });
        }
        
        // Download QR code functionality
        if (downloadQrBtn) {
            downloadQrBtn.addEventListener('click', function() {
                const qrContainer = document.getElementById('qr-code-container');
                if (qrContainer) {
                    // Try to get canvas from QR code
                    const canvas = qrContainer.querySelector('canvas');
                    if (canvas) {
                        // Download QR code as PNG
                        const link = document.createElement('a');
                        link.download = 'qr-code.png';
                        link.href = canvas.toDataURL();
                        link.click();
                        showNotification('QR-код скачан!', 'success');
                    } else {
                        // Fallback: generate QR code as data URL and download
                        const modalTitle = document.getElementById('modal-title')?.textContent || 'lesson';
                        const lessonUrl = shareLink.value;
                        
                        if (typeof QRCode !== 'undefined' && lessonUrl) {
                            QRCode.toDataURL(lessonUrl, {
                                width: 256,
                                margin: 2,
                                color: {
                                    dark: '#000000',
                                    light: '#FFFFFF'
                                }
                            }, function(error, url) {
                                if (error) {
                                    showNotification('Ошибка при скачивании QR-кода', 'error');
                                } else {
                                    const link = document.createElement('a');
                                    link.download = `${modalTitle}_qr-code.png`;
                                    link.href = url;
                                    link.click();
                                    showNotification('QR-код скачан!', 'success');
                                }
                            });
                        } else {
                            showNotification('Ошибка при скачивании QR-кода', 'error');
                        }
                    }
                }
            });
        }
    }
}

// Helper function to download files
function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// Generate QR code using qrcode.js library
function generateQRCode(text) {
    const qrContainer = document.getElementById('qr-code-container');
    if (qrContainer && typeof QRCode !== 'undefined') {
        // Clear container
        qrContainer.innerHTML = '';
        
        // Generate QR code
        QRCode.toCanvas(qrContainer, text, {
            width: 128,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            }
        }, function(error) {
            if (error) {
                console.error('QR Code generation error:', error);
                // Fallback to placeholder
                qrContainer.innerHTML = `
                    <div class="text-center">
                        <i class="fas fa-qrcode text-4xl text-gray-400 mb-2"></i>
                        <p class="text-xs text-gray-500">QR-код для: ${text.substring(0, 30)}...</p>
                    </div>
                `;
            }
        });
    } else {
        // Fallback if QR library is not loaded
        qrContainer.innerHTML = `
            <div class="text-center">
                <i class="fas fa-qrcode text-4xl text-gray-400 mb-2"></i>
                <p class="text-xs text-gray-500">QR-код для: ${text.substring(0, 30)}...</p>
            </div>
        `;
    }
}

// Fallback copy function for older browsers
function fallbackCopyTextToClipboard(text, successMessage = 'Текст скопирован в буфер обмена!') {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showNotification(successMessage, 'success');
        } else {
            showNotification('Не удалось скопировать', 'error');
        }
    } catch (err) {
        showNotification('Ошибка при копировании', 'error');
    }
    
    document.body.removeChild(textArea);
}

// Show notification function (if not already defined)
function showNotification(message, type = 'info') {
    // Check if notification function exists
    if (typeof window.showNotification === 'function') {
        window.showNotification(message, type);
    } else {
        // Create enhanced notification with animations
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white z-50 notification-slide-in shadow-lg ${
            type === 'success' ? 'bg-green-500' :
            type === 'error' ? 'bg-red-500' :
            type === 'warning' ? 'bg-yellow-500' : 'bg-blue-500'
        }`;
        
        // Add icon based on type
        const icon = document.createElement('i');
        icon.className = `fas mr-2 ${
            type === 'success' ? 'fa-check-circle' :
            type === 'error' ? 'fa-exclamation-circle' :
            type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle'
        }`;
        
        notification.appendChild(icon);
        notification.appendChild(document.createTextNode(message));
        
        document.body.appendChild(notification);
        
        // Auto-remove with slide-out animation
        setTimeout(() => {
            notification.classList.remove('notification-slide-in');
            notification.classList.add('notification-slide-out');
            
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
        
        // Make notification clickable to dismiss
        notification.addEventListener('click', () => {
            notification.classList.remove('notification-slide-in');
            notification.classList.add('notification-slide-out');
            
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        });
    }
}

