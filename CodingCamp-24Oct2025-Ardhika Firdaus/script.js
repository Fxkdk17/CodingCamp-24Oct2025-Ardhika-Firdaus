// Array untuk menyimpan daftar tugas
let tasks = [];


const todoForm = document.getElementById('todoForm');
const taskInput = document.getElementById('taskInput');
const dateInput = document.getElementById('dateInput');
const filterInput = document.getElementById('filterInput');
const todoList = document.getElementById('todoList');


todoForm.addEventListener('submit', function(event) {
    event.preventDefault(); 
    tambahTugas();
});


function tambahTugas() {
    const taskText = taskInput.value.trim();
    const taskDate = dateInput.value;


    if (taskText === '' || taskDate === '') {
        alert('Harap isi semua bidang tugas dan tanggal!');
        return;
    }

    const task = {
        description: taskText,
        date: taskDate
    };
    tasks.push(task); 
    taskInput.value = '';
    dateInput.value = '';

    
    renderTugas();
}
function hapusTugas(index) {
    tasks.splice(index, 1);
    renderTugas();
}

function renderTugas() {
    todoList.innerHTML = '';
    const filterText = filterInput.value.trim().toLowerCase();
    tasks.forEach((task, index) => {
        if (filterText === '' || task.description.toLowerCase().includes(filterText)) {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${task.description} - ${task.date}</span>
                <button onclick="hapusTugas(${index})">Hapus</button>
            `;
            todoList.appendChild(li);
        }
    });
}
filterInput.addEventListener('input', renderTugas);
renderTugas();
