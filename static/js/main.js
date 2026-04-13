document.addEventListener('DOMContentLoaded', () => {
    fetchTasks();
});

async function fetchTasks() {
    try {
        const response = await fetch('/api/tasks');
        const tasks = await response.json();
        renderTasks(tasks);
    } catch (error) {
        console.error('Erro ao buscar tarefas:', error);
    }
}

function renderTasks(tasks) {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = '<p style="text-align: center; color: #999;">Nenhuma tarefa encontrada.</p>';
        return;
    }

    tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';
        
        const isCompleted = task.status === 'concluido';
        
        taskItem.innerHTML = `
            <div class="task-info">
                <h3 style="${isCompleted ? 'text-decoration: line-through; color: #999;' : ''}">${task.title}</h3>
                <p>${task.description || 'Sem descrição'}</p>
                <small>Criado em: ${task.created_at}</small>
                <span class="task-status status-${task.status}">${task.status}</span>
            </div>
            <div class="task-actions">
                ${!isCompleted ? `<button class="btn-complete" onclick="updateTaskStatus(${task.id}, 'concluido')">Concluir</button>` : `<button class="btn-complete" onclick="updateTaskStatus(${task.id}, 'pendente')">Reabrir</button>`}
                <button class="btn-delete" onclick="deleteTask(${task.id})">Excluir</button>
            </div>
        `;
        taskList.appendChild(taskItem);
    });
}

async function createTask() {
    const titleInput = document.getElementById('task-title');
    const descInput = document.getElementById('task-desc');
    
    const title = titleInput.value.trim();
    const description = descInput.value.trim();

    if (!title) {
        alert('O título é obrigatório!');
        return;
    }

    try {
        const response = await fetch('/api/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, description })
        });

        if (response.ok) {
            titleInput.value = '';
            descInput.value = '';
            fetchTasks();
        } else {
            const error = await response.json();
            alert('Erro: ' + error.error);
        }
    } catch (error) {
        console.error('Erro ao criar tarefa:', error);
    }
}

async function updateTaskStatus(id, status) {
    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status })
        });

        if (response.ok) {
            fetchTasks();
        }
    } catch (error) {
        console.error('Erro ao atualizar tarefa:', error);
    }
}

async function deleteTask(id) {
    if (!confirm('Tem certeza que deseja excluir esta tarefa?')) return;

    try {
        const response = await fetch(`/api/tasks/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            fetchTasks();
        }
    } catch (error) {
        console.error('Erro ao excluir tarefa:', error);
    }
}
