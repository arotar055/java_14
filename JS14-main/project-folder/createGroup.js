document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById('groupForm');
    const messagesDiv = document.getElementById('messages');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        messagesDiv.innerHTML = '';

        // Очистка подсветки полей
        document.querySelectorAll('input').forEach(input => input.classList.remove('error-field'));

        const groupData = {
            Name: document.getElementById('groupName').value.trim(),
            MaxStudents: parseInt(document.getElementById('maxStudents').value)
        };

        try {
            const response = await fetch('/Group/CreateGroup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(groupData)
            });

            const result = await response.json();

            if (!response.ok) {
                // Показ помилок від бекенду
                result.errors.forEach(err => {
                    const p = document.createElement('p');
                    p.textContent = err;
                    p.classList.add('error');
                    messagesDiv.appendChild(p);

                    // Підсвічування поля, якщо помилка містить "Назва" або "кількість"
                    if (err.includes("Назва")) {
                        document.getElementById('groupName').classList.add('error-field');
                    }
                    if (err.includes("кількість")) {
                        document.getElementById('maxStudents').classList.add('error-field');
                    }
                });
            } else {
                const p = document.createElement('p');
                p.textContent = result.message;
                p.classList.add('success');
                messagesDiv.appendChild(p);
                form.reset();
            }
        } catch (error) {
            const p = document.createElement('p');
            p.textContent = `Сталася помилка: ${error}`;
            p.classList.add('error');
            messagesDiv.appendChild(p);
        }
    });
});
