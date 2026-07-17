let todos = JSON.parse(localStorage.getItem('todos')) || [], filter = 'all';

const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const filterDiv = document.querySelector('.filters');

const saveAndRender = () => {
    localStorage.setItem('todos', JSON.stringify(todos));
    list.innerHTML = todos
        .filter(t => filter === 'all' || (filter === 'completed' ? t.completed : !t.completed))
        .map(t => `
            <li class="todo-item ${t.completed ? 'completed' : ''}" data-id="${t.id}">
                <input type="checkbox" class="toggle" ${t.completed ? 'checked' : ''}>
                <span class="todo-text">${t.text}</span>
                <button class="delete-btn">Delete</button>
            </li>`).join('');
};

// CREATE
form.addEventListener('submit', e => {
    e.preventDefault();
    if (input.value.trim()) todos.push({ id: Date.now().toString(), text: input.value.trim(), completed: false });
    input.value = '';
    saveAndRender();
});

// UPDATE & DELETE
list.addEventListener('click', e => {
    const li = e.target.closest('li'), id = li?.dataset.id;
    if (e.target.classList.contains('toggle')) {
        todos.find(t => t.id === id).completed = e.target.checked;
    } else if (e.target.classList.contains('delete-btn')) {
        todos = todos.filter(t => t.id !== id);
    }
    saveAndRender();
});

// FILTERING
filterDiv.addEventListener('click', e => {
    if (e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        filter = e.target.dataset.filter;
        saveAndRender();
    }
});

saveAndRender();