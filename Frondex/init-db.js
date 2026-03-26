const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Создаем подключение к базе данных
const db = new sqlite3.Database('./frondex.db', (err) => {
    if (err) {
        console.error('Ошибка подключения к базе данных:', err.message);
        return;
    }
    console.log('Подключение к базе данных SQLite успешно');
});

// Создаем таблицу проектов
const createProjectsTable = `
CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT DEFAULT 'В разработке',
    technologies TEXT,
    image_path TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
)`;

// Создаем таблицу кодов проектов
const createProjectCodesTable = `
CREATE TABLE IF NOT EXISTS project_codes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id INTEGER NOT NULL,
    html_code TEXT,
    css_code TEXT,
    js_code TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects (id) ON DELETE CASCADE
)`;

// Создаем индексы для улучшения производительности
const createIndexes = `
CREATE INDEX IF NOT EXISTS idx_projects_status ON projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_created_at ON projects(created_at);
CREATE INDEX IF NOT EXISTS idx_project_codes_project_id ON project_codes(project_id);
`;

// Функция для создания таблиц
function createTables() {
    return new Promise((resolve, reject) => {
        db.serialize(() => {
            // Создаем таблицы
            db.run(createProjectsTable, (err) => {
                if (err) {
                    console.error('Ошибка создания таблицы projects:', err.message);
                    reject(err);
                    return;
                }
                console.log('Таблица projects создана успешно');
            });

            db.run(createProjectCodesTable, (err) => {
                if (err) {
                    console.error('Ошибка создания таблицы project_codes:', err.message);
                    reject(err);
                    return;
                }
                console.log('Таблица project_codes создана успешно');
            });

            db.run(createIndexes, (err) => {
                if (err) {
                    console.error('Ошибка создания индексов:', err.message);
                    reject(err);
                    return;
                }
                console.log('Индексы созданы успешно');
            });

            // Добавляем несколько тестовых проектов
            addSampleProjects().then(() => {
                console.log('Тестовые проекты добавлены');
                resolve();
            }).catch(reject);
        });
    });
}

// Функция для добавления тестовых проектов
function addSampleProjects() {
    return new Promise((resolve, reject) => {
        const sampleProjects = [
            {
                title: 'Calculator',
                description: 'Калькулятор с современным дизайном',
                status: 'Завершен',
                technologies: ['HTML', 'CSS', 'JavaScript'],
                image_path: 'images/calculator.jpg',
                codes: {
                    html: `<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Калькулятор</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="calculator">
        <div class="display">
            <div class="previous-operand"></div>
            <div class="current-operand">0</div>
        </div>
        <button class="span-two clear">AC</button>
        <button class="delete">DEL</button>
        <button class="operator">÷</button>
        <button class="number">7</button>
        <button class="number">8</button>
        <button class="number">9</button>
        <button class="operator">×</button>
        <button class="number">4</button>
        <button class="number">5</button>
        <button class="number">6</button>
        <button class="operator">-</button>
        <button class="number">1</button>
        <button class="number">2</button>
        <button class="number">3</button>
        <button class="operator">+</button>
        <button class="number span-two">0</button>
        <button class="number">.</button>
        <button class="equals">=</button>
    </div>
    <script src="script.js"></script>
</body>
</html>`,
                    css: `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: linear-gradient(45deg, #1a1a2e, #16213e);
    font-family: 'Arial', sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
}

.calculator {
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border-radius: 20px;
    padding: 20px;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.2);
    display: grid;
    grid-template-columns: repeat(4, 80px);
    grid-template-rows: repeat(5, 80px);
    gap: 10px;
}

.display {
    grid-column: 1 / -1;
    background: rgba(0, 0, 0, 0.3);
    border-radius: 10px;
    padding: 20px;
    text-align: right;
    color: white;
    margin-bottom: 10px;
}

.previous-operand {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.7);
    min-height: 20px;
}

.current-operand {
    font-size: 32px;
    font-weight: bold;
    margin-top: 5px;
}

button {
    background: rgba(255, 255, 255, 0.1);
    border: none;
    border-radius: 15px;
    color: white;
    font-size: 20px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
    border: 1px solid rgba(255, 255, 255, 0.2);
}

button:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
}

button:active {
    transform: translateY(0);
}

.span-two {
    grid-column: span 2;
}

.operator {
    background: rgba(0, 255, 255, 0.3);
    color: #00ffff;
}

.equals {
    background: rgba(0, 255, 0, 0.3);
    color: #00ff00;
}

.clear {
    background: rgba(255, 0, 0, 0.3);
    color: #ff6b6b;
}

.delete {
    background: rgba(255, 165, 0, 0.3);
    color: #ffa500;
}`,
                    javascript: `class Calculator {
    constructor() {
        this.previousOperand = '';
        this.currentOperand = '0';
        this.operation = undefined;
        this.updateDisplay();
    }

    clear() {
        this.previousOperand = '';
        this.currentOperand = '0';
        this.operation = undefined;
        this.updateDisplay();
    }

    delete() {
        if (this.currentOperand === '0') return;
        this.currentOperand = this.currentOperand.toString().slice(0, -1);
        if (this.currentOperand === '') this.currentOperand = '0';
        this.updateDisplay();
    }

    appendNumber(number) {
        if (number === '.' && this.currentOperand.includes('.')) return;
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number;
        } else {
            this.currentOperand = this.currentOperand.toString() + number;
        }
        this.updateDisplay();
    }

    chooseOperation(operation) {
        if (this.currentOperand === '') return;
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
        this.updateDisplay();
    }

    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);
        if (isNaN(prev) || isNaN(current)) return;

        switch (this.operation) {
            case '+':
                computation = prev + current;
                break;
            case '-':
                computation = prev - current;
                break;
            case '×':
                computation = prev * current;
                break;
            case '÷':
                if (current === 0) {
                    alert('Деление на ноль невозможно!');
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }

        this.currentOperand = computation;
        this.operation = undefined;
        this.previousOperand = '';
        this.updateDisplay();
    }

    getDisplayNumber(number) {
        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];
        let integerDisplay;
        
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }
        
        if (decimalDigits != null) {
            return \`\${integerDisplay}.\${decimalDigits}\`;
        } else {
            return integerDisplay;
        }
    }

    updateDisplay() {
        document.querySelector('.current-operand').textContent = this.getDisplayNumber(this.currentOperand);
        if (this.operation != null) {
            document.querySelector('.previous-operand').textContent = \`\${this.getDisplayNumber(this.previousOperand)} \${this.operation}\`;
        } else {
            document.querySelector('.previous-operand').textContent = '';
        }
    }
}

const calculator = new Calculator();

// Event listeners
document.querySelectorAll('.number').forEach(button => {
    button.addEventListener('click', () => {
        calculator.appendNumber(button.textContent);
    });
});

document.querySelectorAll('.operator').forEach(button => {
    button.addEventListener('click', () => {
        calculator.chooseOperation(button.textContent);
    });
});

document.querySelector('.equals').addEventListener('click', () => {
    calculator.compute();
});

document.querySelector('.clear').addEventListener('click', () => {
    calculator.clear();
});

document.querySelector('.delete').addEventListener('click', () => {
    calculator.delete();
});

// Keyboard support
document.addEventListener('keydown', (e) => {
    if (e.key >= '0' && e.key <= '9' || e.key === '.') {
        calculator.appendNumber(e.key);
    } else if (e.key === '+' || e.key === '-') {
        calculator.chooseOperation(e.key);
    } else if (e.key === '*') {
        calculator.chooseOperation('×');
    } else if (e.key === '/') {
        calculator.chooseOperation('÷');
    } else if (e.key === 'Enter' || e.key === '=') {
        calculator.compute();
    } else if (e.key === 'Backspace') {
        calculator.delete();
    } else if (e.key === 'Escape') {
        calculator.clear();
    }
});`
                }
            },
            {
                title: 'Portfolio Website',
                description: 'Персональный сайт-портфолио',
                status: 'В разработке',
                technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
                image_path: 'images/portfolio.jpg',
                codes: {
                    html: '<!DOCTYPE html><html><head><title>Portfolio</title></head><body><h1>Portfolio</h1></body></html>',
                    css: 'body { font-family: Arial; }',
                    javascript: 'console.log("Portfolio loaded");'
                }
            }
        ];

        let completed = 0;
        sampleProjects.forEach((project, index) => {
            const { codes, ...projectData } = project;
            
            // Вставляем проект
            db.run(`
                INSERT INTO projects (title, description, status, technologies, image_path)
                VALUES (?, ?, ?, ?, ?)
            `, [
                projectData.title,
                projectData.description,
                projectData.status,
                JSON.stringify(projectData.technologies),
                projectData.image_path
            ], function(err) {
                if (err) {
                    console.error('Ошибка добавления проекта:', err.message);
                    return;
                }
                
                const projectId = this.lastID;
                
                // Вставляем коды проекта
                db.run(`
                    INSERT INTO project_codes (project_id, html_code, css_code, js_code)
                    VALUES (?, ?, ?, ?)
                `, [
                    projectId,
                    codes.html,
                    codes.css,
                    codes.javascript
                ], function(err) {
                    if (err) {
                        console.error('Ошибка добавления кодов:', err.message);
                    }
                    
                    completed++;
                    if (completed === sampleProjects.length) {
                        resolve();
                    }
                });
            });
        });
    });
}

// Запускаем инициализацию
createTables()
    .then(() => {
        console.log('База данных успешно инициализирована!');
        db.close();
    })
    .catch((err) => {
        console.error('Ошибка инициализации базы данных:', err);
        db.close();
    });
