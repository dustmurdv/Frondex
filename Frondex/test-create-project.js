const { createProject } = require('./create-html-project.js');

const testProject = {
    title: 'Test Project',
    description: 'Тестовый проект для демонстрации',
    status: 'В разработке',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    codes: {
        html: '<!DOCTYPE html><html><head><title>Test</title></head><body><h1>Test Project</h1><p>Это тестовый проект</p></body></html>',
        css: 'body { font-family: Arial; text-align: center; padding: 20px; }',
        javascript: 'console.log("Test project loaded!");'
    }
};

console.log('Создание тестового проекта...');
createProject(testProject);
