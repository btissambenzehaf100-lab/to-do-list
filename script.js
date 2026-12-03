const form = document.querySelector('#form');

const input = document.querySelector('#taskInput');

const ul = document.querySelector('#taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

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

            saveTasks()

        });

        const deleteButton = document.createElement('button');

        deleteButton.textContent = 'Delete';

        li.appendChild(deleteButton);

        deleteButton.addEventListener('click', (e) => {

            e.stopPropagation();

            tasks = tasks.filter((t) => t.id !== task.id);

            renderTasks();

            saveTasks()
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

    saveTasks()
});

function saveTasks() {

    localStorage.setItem('tasks', JSON.stringify(tasks));
};
