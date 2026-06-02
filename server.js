const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve static files - only allow specific files or directories
const allowedFiles = [
    'index.html', 'about.html', 'teams.html', 'leagues.html',
    'news.html', 'contacts.html', 'app.js', 'styles.css'
];

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

allowedFiles.forEach(file => {
    app.get(`/${file}`, (req, res) => {
        res.sendFile(path.join(__dirname, file));
    });
});

// Mock Data
const news = [
    { id: 1, title: 'Сборная Кыргызстана готовится к отборочным матчам ЧМ', date: '25.05.2024', summary: 'Главный тренер огласил список игроков, вызванных на предстоящие сборы.' },
    { id: 2, title: 'Кыргызская Премьер-Лига: результаты 10-го тура', date: '23.05.2024', summary: 'Лидеры чемпионата продолжают борьбу за первое место.' },
    { id: 3, title: 'Открытие новой футбольной академии в Оше', date: '20.05.2024', summary: 'Проект направлен на развитие детско-юношеского футбола в регионе.' }
];

const standings = [
    { pos: 1, team: 'Абдыш-Ата', p: 10, w: 8, d: 1, l: 1, pts: 25 },
    { pos: 2, team: 'Дордой', p: 10, w: 7, d: 2, l: 1, pts: 23 },
    { pos: 3, team: 'Алай', p: 10, w: 6, d: 2, l: 2, pts: 20 },
    { pos: 4, team: 'Мурас Юнайтед', p: 10, w: 5, d: 3, l: 2, pts: 18 }
];

const announcements = [
    { id: 1, title: 'Заявка на участие в любительской лиге 2024', date: '01.06.2024' },
    { id: 2, title: 'Семинар для футбольных арбитров в Бишкеке', date: '05.06.2024' }
];

// API Routes
app.get('/api/news', (req, res) => {
    res.json(news);
});

app.get('/api/standings', (req, res) => {
    res.json(standings);
});

app.get('/api/announcements', (req, res) => {
    res.json(announcements);
});

app.post('/api/contact', (req, res) => {
    const contactData = req.body;
    console.log('Contact form submission:', contactData);

    // Save to a local JSON file for persistence
    const filePath = path.join(__dirname, 'contacts.json');
    let contacts = [];
    if (fs.existsSync(filePath)) {
        contacts = JSON.parse(fs.readFileSync(filePath));
    }
    contacts.push({ ...contactData, timestamp: new Date() });
    fs.writeFileSync(filePath, JSON.stringify(contacts, null, 2));

    res.status(200).json({ message: 'Сообщение успешно отправлено!' });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
