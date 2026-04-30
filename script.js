const todoList = document.getElementById('todo-list');
const taskTypeSelect = document.getElementById('task-type-select');
const numericGoalInput = document.getElementById('numeric-goal');

// Mostrar/Esconder campo de meta
taskTypeSelect.addEventListener('change', () => {
    numericGoalInput.style.display = taskTypeSelect.value === 'numeric' ? 'block' : 'none';//o que significa essa linha?
});

// Salvar no LocalStorage
function salvarTarefas() {
    const tarefas = [];
    document.querySelectorAll('.todo-item').forEach(item => {
        tarefas.push({
            texto: item.querySelector('.task-text').innerText,
            concluida: item.classList.contains('completed'),
            tipo: item.dataset.tipo,
            atual: parseInt(item.dataset.atual) || 0,
            meta: parseInt(item.dataset.meta) || 0
        });
    });
    localStorage.setItem('minhasTarefas', JSON.stringify(tarefas));
}

// Criar Elemento HTML da Tarefa
function criarElementoTarefa(texto, concluida, tipo, atual = 0, meta = 0) {
    const isNumeric = tipo === 'numeric';
    const porcentagem = isNumeric ? (atual / meta) * 100 : 0;
    
    const html = `
        <li class="todo-item ${concluida ? 'completed' : ''}" data-tipo="${tipo}" data-atual="${atual}" data-meta="${meta}">
            <div class="content">
                <span class="task-text">${texto}</span>
                ${isNumeric ? `
                    <div class="progress-container">
                        <small class="counter">${atual} / ${meta}</small>
                        <div class="progress-bar"><div class="progress-fill" style="width: ${porcentagem}%"></div></div>
                    </div>` : ''}
            </div>
            <div class="actions">
                ${isNumeric && !concluida ? '<button class="plus-btn">➕</button><button class="minus-btn">➖</button>' : ''}
                <button class="complete-btn">✔</button>
                <button class="delete-btn">✖</button>
            </div>
        </li>`;
    todoList.insertAdjacentHTML('beforeend', html);
}

// Adicionar Tarefa
document.getElementById('add-btn').addEventListener('click', () => {
    const input = document.getElementById('todo-input');
    const texto = input.value.trim();
    const tipo = taskTypeSelect.value;
    const meta = parseInt(numericGoalInput.value);

    if (!texto || (tipo === 'numeric' && isNaN(meta))) return alert("Preencha os campos corretamente!");

    criarElementoTarefa(texto, false, tipo, 0, meta);
    input.value = '';
    numericGoalInput.value = '';
    salvarTarefas();
});

// Delegação de Eventos (Click na Lista)
todoList.addEventListener('click', (e) => {
    const el = e.target;
    const item = el.closest('.todo-item');

    // Se clicar fora de um item (espaço vazio), interrompe a função
    if (!item) return;

    if (el.classList.contains('delete-btn')) {
        item.remove();
    } 
    else if (el.classList.contains('complete-btn')) {
        item.classList.toggle('completed');
    } 
    else if (el.classList.contains('plus-btn') || el.classList.contains('minus-btn')) {
        // Pegamos os valores atuais antes de decidir se somamos ou subtraímos
        let atual = parseInt(item.dataset.atual);
        let meta = parseInt(item.dataset.meta);

        // Ajustamos o valor dependendo do botão
        if (el.classList.contains('plus-btn')) {
            if (atual < meta) atual++;
        } else {
            if (atual > 0) atual--;
        }

        // Atualizamos o HTML e o Dataset
        item.dataset.atual = atual;
        item.querySelector('.counter').innerText = `${atual} / ${meta}`;
        item.querySelector('.progress-fill').style.width = `${(atual / meta) * 100}%`;

        // Lógica automática de conclusão
        if (atual === meta) {
            item.classList.add('completed');
        } else {
            item.classList.remove('completed');
        }
    }

    // Salva sempre ao final de qualquer ação
    salvarTarefas();
});

// Carregar ao iniciar
(function carregar() {
    const salvas = JSON.parse(localStorage.getItem('minhasTarefas') || '[]');
    salvas.forEach(t => criarElementoTarefa(t.texto, t.concluida, t.tipo, t.atual, t.meta));
})();
const themeBtn = document.getElementById('tema-btn');
const body = document.body;

// 1. Verificar se existe um tema salvo no LocalStorage
const temaSalvo = localStorage.getItem('tema');

if (temaSalvo === 'dark') {
    body.classList.add('dark-theme');
}

// 2. Evento de clique para alternar
themeBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    
    // 3. Salvar a escolha do usuário
    if (body.classList.contains('dark-theme')) {
        localStorage.setItem('tema', 'dark');
    } else {
        localStorage.setItem('tema', 'light');
    }
});