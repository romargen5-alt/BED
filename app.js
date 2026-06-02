document.addEventListener('DOMContentLoaded', () => {
    // Current location highlight
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.style.color = 'var(--secondary)';
        }
    });

    // Dynamic News
    const newsGrid = document.getElementById('news-grid');
    if (newsGrid) {
        fetch('/api/news')
            .then(res => res.json())
            .then(data => {
                newsGrid.innerHTML = data.map(item => `
                    <article class="card">
                        <div class="card-img" style="display: flex; align-items: center; justify-content: center; background: #ddd; color: #999;">
                            <i class="fas fa-camera fa-3x"></i>
                        </div>
                        <div class="card-body">
                            <div class="card-date">${item.date}</div>
                            <h3 class="card-title">${item.title}</h3>
                            <p>${item.summary}</p>
                            <a href="news.html" style="color: var(--secondary); text-decoration: none; font-weight: 700;">Читать далее</a>
                        </div>
                    </article>
                `).join('');
            })
            .catch(err => console.error('Error fetching news:', err));
    }

    // Dynamic Announcements
    const announcementsList = document.getElementById('announcements-list');
    if (announcementsList) {
        fetch('/api/announcements')
            .then(res => res.json())
            .then(data => {
                announcementsList.innerHTML = data.map(item => `
                    <div style="padding: 15px; border-left: 4px solid var(--secondary); background: #f9f9f9; margin-bottom: 15px;">
                        <div style="font-size: 0.8rem; color: var(--gray);">${item.date}</div>
                        <div style="font-weight: 700; color: var(--primary);">${item.title}</div>
                    </div>
                `).join('');
            })
            .catch(err => console.error('Error fetching announcements:', err));
    }

    // Dynamic Standings
    const standingsContainer = document.getElementById('standings-table-container');
    if (standingsContainer) {
        fetch('/api/standings')
            .then(res => res.json())
            .then(data => {
                standingsContainer.innerHTML = `
                    <table class="standings-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Команда</th>
                                <th>И</th>
                                <th>О</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${data.map(team => `
                                <tr>
                                    <td>${team.pos}</td>
                                    <td><strong>${team.team}</strong></td>
                                    <td>${team.p}</td>
                                    <td>${team.pts}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                `;
            })
            .catch(err => console.error('Error fetching standings:', err));
    }

    // Contact Form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            .then(res => res.json())
            .then(data => {
                alert(data.message);
                contactForm.reset();
            })
            .catch(err => {
                console.error('Error submitting form:', err);
                alert('Произошла ошибка при отправке сообщения.');
            });
        });
    }
});
