const fs = require('fs');
const path = require('path');

/**
 * Создает HTML файлы для проекта в папке html-projects
 * @param {Object} project - Объект проекта
 * @param {string} project.title - Название проекта
 * @param {string} project.description - Описание проекта
 * @param {string} project.status - Статус проекта
 * @param {Array} project.technologies - Массив технологий
 * @param {Object} project.codes - Объект с кодами
 * @param {string} project.codes.html - HTML код
 * @param {string} project.codes.css - CSS код
 * @param {string} project.codes.javascript - JavaScript код
 */
function createHtmlProject(project) {
    // Создаем название папки (транслитерация и очистка)
    const folderName = project.title
        .toLowerCase()
        .replace(/[^a-z0-9а-яё]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '');
    
    const projectPath = path.join(__dirname, 'html-projects', folderName);
    
    try {
        // Создаем папку проекта
        if (!fs.existsSync(projectPath)) {
            fs.mkdirSync(projectPath, { recursive: true });
            console.log(`✅ Создана папка: ${projectPath}`);
        }
        
        // Создаем HTML файл
        const htmlContent = project.codes.html || `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${project.title}</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h1>${project.title}</h1>
    <p>${project.description}</p>
    <script src="script.js"></script>
</body>
</html>`;
        
        fs.writeFileSync(path.join(projectPath, 'index.html'), htmlContent);
        console.log(`✅ Создан файл: ${folderName}/index.html`);
        
        // Создаем CSS файл
        const cssContent = project.codes.css || `/* Стили для проекта ${project.title} */
body {
    font-family: Arial, sans-serif;
    margin: 0;
    padding: 20px;
    background: #f5f5f5;
}

h1 {
    color: #333;
    text-align: center;
}

p {
    color: #666;
    text-align: center;
    font-size: 18px;
}`;
        
        fs.writeFileSync(path.join(projectPath, 'style.css'), cssContent);
        console.log(`✅ Создан файл: ${folderName}/style.css`);
        
        // Создаем JavaScript файл
        const jsContent = project.codes.javascript || `// JavaScript для проекта ${project.title}
console.log('Проект ${project.title} загружен!');

// Добавьте здесь вашу логику
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM загружен для проекта ${project.title}');
});`;
        
        fs.writeFileSync(path.join(projectPath, 'script.js'), jsContent);
        console.log(`✅ Создан файл: ${folderName}/script.js`);
        
        // Создаем README для проекта
        const readmeContent = `# ${project.title}

${project.description}

## Статус
${project.status}

## Технологии
${project.technologies.map(tech => `- ${tech}`).join('\n')}

## Файлы
- \`index.html\` - Основной HTML файл
- \`style.css\` - Стили CSS
- \`script.js\` - JavaScript функциональность

## Запуск
Откройте \`index.html\` в браузере для просмотра проекта.

## Создано автоматически
Этот проект был создан автоматически системой Frondex.
`;
        
        fs.writeFileSync(path.join(projectPath, 'README.md'), readmeContent);
        console.log(`✅ Создан файл: ${folderName}/README.md`);
        
        console.log(`🎉 Проект "${project.title}" успешно создан в папке ${folderName}/`);
        return true;
        
    } catch (error) {
        console.error(`❌ Ошибка при создании проекта "${project.title}":`, error.message);
        return false;
    }
}

/**
 * Обновляет projects-viewer.html, добавляя новый проект
 * @param {Object} project - Объект проекта
 */
function updateProjectsViewer(project) {
    const viewerPath = path.join(__dirname, 'html-projects', 'projects-viewer.html');
    
    if (!fs.existsSync(viewerPath)) {
        console.log('⚠️ Файл projects-viewer.html не найден, пропускаем обновление');
        return;
    }
    
    try {
        let content = fs.readFileSync(viewerPath, 'utf8');
        
        // Создаем HTML для нового проекта
        const folderName = project.title
            .toLowerCase()
            .replace(/[^a-z0-9а-яё]/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-|-$/g, '');
        
        const statusClass = project.status === 'Завершен' ? 'status-completed' : 'status-development';
        const statusText = project.status === 'Завершен' ? 'Завершен' : 'В разработке';
        
        const projectHtml = `
            <!-- ${project.title} Project -->
            <div class="project-card">
                <h2 class="project-title">${project.title}</h2>
                <div class="project-status ${statusClass}">${statusText}</div>
                <p class="project-description">
                    ${project.description}
                </p>
                <div class="project-tech">
                    ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('\n                    ')}
                </div>
                <div class="project-links">
                    <a href="${folderName}/index.html" class="project-link" target="_blank">Открыть проект</a>
                </div>
                <div class="folder-info">
                    <strong>Папка:</strong> ${folderName}/<br>
                    <strong>Файлы:</strong> index.html, style.css, script.js
                </div>
            </div>`;
        
        // Вставляем новый проект перед закрывающим тегом projects-grid
        const insertPosition = content.indexOf('        </div>');
        if (insertPosition !== -1) {
            content = content.slice(0, insertPosition) + projectHtml + '\n        ' + content.slice(insertPosition);
            fs.writeFileSync(viewerPath, content);
            console.log(`✅ Обновлен projects-viewer.html для проекта "${project.title}"`);
        }
        
    } catch (error) {
        console.error(`❌ Ошибка при обновлении projects-viewer.html:`, error.message);
    }
}

/**
 * Основная функция для создания HTML проекта
 * @param {Object} project - Объект проекта
 */
function createProject(project) {
    console.log(`🚀 Создание HTML проекта: ${project.title}`);
    console.log('─'.repeat(50));
    
    if (!project.title) {
        console.error('❌ Ошибка: отсутствует название проекта');
        return false;
    }
    
    if (!project.codes) {
        console.log('⚠️ Предупреждение: отсутствуют коды проекта, будут созданы шаблонные файлы');
        project.codes = {};
    }
    
    const success = createHtmlProject(project);
    
    if (success) {
        updateProjectsViewer(project);
        console.log('─'.repeat(50));
        console.log(`✨ Проект "${project.title}" готов к использованию!`);
        console.log(`📁 Папка: html-projects/${project.title.toLowerCase().replace(/[^a-z0-9а-яё]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '')}/`);
    }
    
    return success;
}

// Экспортируем функции для использования в других модулях
module.exports = {
    createHtmlProject,
    updateProjectsViewer,
    createProject
};

// Если скрипт запущен напрямую
if (require.main === module) {
    console.log('📝 Скрипт для создания HTML проектов Frondex');
    console.log('Использование: node create-html-project.js');
    console.log('Или импортируйте функции в другой модуль');
    
    // Пример использования
    const exampleProject = {
        title: 'Example Project',
        description: 'Пример проекта для демонстрации',
        status: 'В разработке',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        codes: {
            html: '<!DOCTYPE html><html><head><title>Example</title></head><body><h1>Example</h1></body></html>',
            css: 'body { font-family: Arial; }',
            javascript: 'console.log("Example loaded");'
        }
    };
    
    console.log('\n📋 Пример проекта:');
    console.log(JSON.stringify(exampleProject, null, 2));
}
