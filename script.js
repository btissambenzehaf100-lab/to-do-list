const form = document.querySelector('#form');

const input = document.querySelector('#taskInput');

const ul = document.querySelector('#taskList');

let tasks = [
    {
        id: 1,
        text: 'Learn JavaScript',
        completed: true,
    },
    {
        id: 2,
        text: 'Build a to-do app',
        completed: false,
    },
];

console.log(tasks);

function renderTasks() {

    ul.innerHTML = '';

    tasks.forEach((task) => {

        const li = document.createElement('li');

        li.textContent = task.text;

        ul.appendChild(li);

        if (task.completed) {

            li.classList.add('done');

        }
        li.addEventListener('click', () => {
            task.completed = !task.completed;
            renderTasks();
        });
    });
}

renderTasks();

form.addEventListener('submit', (e) => {

    e.preventDefault();

    const taskText = input.value.trim();

    if (taskText === '') {

        return;
    }
    tasks.push({
        id: Date.now(),
        text: taskText,
        completed: false,
    });

    input.value = '';

    renderTasks();
});
