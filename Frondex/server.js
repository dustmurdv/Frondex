const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));
app.use(express.static(path.join(__dirname)));

// Database connection
const db = new sqlite3.Database('./frondex.db', (err) => {
    if (err) {
        console.error('Ошибка подключения к базе данных:', err.message);
    } else {
        console.log('Подключение к базе данных SQLite успешно');
    }
});

// API Routes

// Получить все проекты
app.get('/api/projects', (req, res) => {
    const sql = `
        SELECT 
            p.id,
            p.title,
            p.description,
            p.status,
            p.technologies,
            p.image_path,
            p.created_at,
            p.updated_at,
            c.html_code,
            c.css_code,
            c.js_code
        FROM projects p
        LEFT JOIN project_codes c ON p.id = c.project_id
        ORDER BY p.created_at DESC
    `;
    
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        
        // Преобразуем строки в объекты с правильной структурой
        const projects = rows.map(row => ({
            id: row.id,
            title: row.title,
            description: row.description,
            status: row.status,
            technologies: row.technologies ? JSON.parse(row.technologies) : [],
            image_path: row.image_path,
            created_at: row.created_at,
            updated_at: row.updated_at,
            codes: {
                html: row.html_code || '',
                css: row.css_code || '',
                javascript: row.js_code || ''
            }
        }));
        
        res.json(projects);
    });
});

// Получить проект по ID
app.get('/api/projects/:id', (req, res) => {
    const sql = `
        SELECT 
            p.id,
            p.title,
            p.description,
            p.status,
            p.technologies,
            p.image_path,
            p.created_at,
            p.updated_at,
            c.html_code,
            c.css_code,
            c.js_code
        FROM projects p
        LEFT JOIN project_codes c ON p.id = c.project_id
        WHERE p.id = ?
    `;
    
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        
        if (!row) {
            res.status(404).json({ error: 'Проект не найден' });
            return;
        }
        
        const project = {
            id: row.id,
            title: row.title,
            description: row.description,
            status: row.status,
            technologies: row.technologies ? JSON.parse(row.technologies) : [],
            image_path: row.image_path,
            created_at: row.created_at,
            updated_at: row.updated_at,
            codes: {
                html: row.html_code || '',
                css: row.css_code || '',
                javascript: row.js_code || ''
            }
        };
        
        res.json(project);
    });
});

// Создать новый проект
app.post('/api/projects', (req, res) => {
    const { title, description, status, technologies, image_path, codes } = req.body;
    
    if (!title) {
        return res.status(400).json({ error: 'Название проекта обязательно' });
    }
    
    const projectSql = `
        INSERT INTO projects (title, description, status, technologies, image_path, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, datetime('now'), datetime('now'))
    `;
    
    db.run(projectSql, [
        title,
        description || '',
        status || 'В разработке',
        JSON.stringify(technologies || []),
        image_path || ''
    ], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        
        const projectId = this.lastID;
        
        // Сохраняем коды проекта
        if (codes) {
            const codesSql = `
                INSERT INTO project_codes (project_id, html_code, css_code, js_code)
                VALUES (?, ?, ?, ?)
            `;
            
            db.run(codesSql, [
                projectId,
                codes.html || '',
                codes.css || '',
                codes.javascript || ''
            ], function(err) {
                if (err) {
                    console.error('Ошибка сохранения кодов:', err.message);
                }
            });
        }
        
        res.status(201).json({
            id: projectId,
            message: 'Проект успешно создан'
        });
    });
});

// Обновить проект
app.put('/api/projects/:id', (req, res) => {
    const { title, description, status, technologies, image_path, codes } = req.body;
    const projectId = req.params.id;
    
    const projectSql = `
        UPDATE projects 
        SET title = ?, description = ?, status = ?, technologies = ?, image_path = ?, updated_at = datetime('now')
        WHERE id = ?
    `;
    
    db.run(projectSql, [
        title,
        description || '',
        status || 'В разработке',
        JSON.stringify(technologies || []),
        image_path || '',
        projectId
    ], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        
        if (this.changes === 0) {
            return res.status(404).json({ error: 'Проект не найден' });
        }
        
        // Обновляем или создаем коды проекта
        if (codes) {
            const checkCodesSql = 'SELECT id FROM project_codes WHERE project_id = ?';
            db.get(checkCodesSql, [projectId], (err, row) => {
                if (row) {
                    // Обновляем существующие коды
                    const updateCodesSql = `
                        UPDATE project_codes 
                        SET html_code = ?, css_code = ?, js_code = ?
                        WHERE project_id = ?
                    `;
                    db.run(updateCodesSql, [
                        codes.html || '',
                        codes.css || '',
                        codes.javascript || '',
                        projectId
                    ]);
                } else {
                    // Создаем новые коды
                    const insertCodesSql = `
                        INSERT INTO project_codes (project_id, html_code, css_code, js_code)
                        VALUES (?, ?, ?, ?)
                    `;
                    db.run(insertCodesSql, [
                        projectId,
                        codes.html || '',
                        codes.css || '',
                        codes.javascript || ''
                    ]);
                }
            });
        }
        
        res.json({ message: 'Проект успешно обновлен' });
    });
});

// Удалить проект
app.delete('/api/projects/:id', (req, res) => {
    const projectId = req.params.id;
    
    // Сначала удаляем коды проекта
    db.run('DELETE FROM project_codes WHERE project_id = ?', [projectId], function(err) {
        if (err) {
            console.error('Ошибка удаления кодов:', err.message);
        }
        
        // Затем удаляем сам проект
        db.run('DELETE FROM projects WHERE id = ?', [projectId], function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
                return;
            }
            
            if (this.changes === 0) {
                return res.status(404).json({ error: 'Проект не найден' });
            }
            
            res.json({ message: 'Проект успешно удален' });
        });
    });
});

// Получить коды проекта
app.get('/api/projects/:id/codes', (req, res) => {
    const sql = 'SELECT html_code, css_code, js_code FROM project_codes WHERE project_id = ?';
    
    db.get(sql, [req.params.id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        
        if (!row) {
            res.status(404).json({ error: 'Коды проекта не найдены' });
            return;
        }
        
        res.json({
            html: row.html_code || '',
            css: row.css_code || '',
            javascript: row.js_code || ''
        });
    });
});

// Обновить коды проекта
app.put('/api/projects/:id/codes', (req, res) => {
    const { html, css, javascript } = req.body;
    const projectId = req.params.id;
    
    const checkSql = 'SELECT id FROM project_codes WHERE project_id = ?';
    db.get(checkSql, [projectId], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        
        if (row) {
            // Обновляем существующие коды
            const updateSql = `
                UPDATE project_codes 
                SET html_code = ?, css_code = ?, js_code = ?
                WHERE project_id = ?
            `;
            db.run(updateSql, [html || '', css || '', javascript || '', projectId], function(err) {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                res.json({ message: 'Коды проекта обновлены' });
            });
        } else {
            // Создаем новые коды
            const insertSql = `
                INSERT INTO project_codes (project_id, html_code, css_code, js_code)
                VALUES (?, ?, ?, ?)
            `;
            db.run(insertSql, [projectId, html || '', css || '', javascript || ''], function(err) {
                if (err) {
                    res.status(500).json({ error: err.message });
                    return;
                }
                res.json({ message: 'Коды проекта созданы' });
            });
        }
    });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`Сервер запущен на порту ${PORT}`);
    console.log(`API доступен по адресу: http://localhost:${PORT}/api`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error('Ошибка закрытия базы данных:', err.message);
        } else {
            console.log('База данных закрыта');
        }
        process.exit(0);
    });
});
