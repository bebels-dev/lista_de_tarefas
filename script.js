// Seleção de elementos
const todoform = document.querySelector("#todo-form");
const todoinput = document.querySelector("#todo-input");
const todolist = document.querySelector("#todo-list");
const editform = document.querySelector("#edit-form");
const editinput = document.querySelector("#edit-input");
const canceleditbtn = document.querySelector("#cancel-edit-btn");

let oldInputValue = ""; // guarda o texto antigo da tarefa

// Função para salvar o todo
const saveTodo = (text) => {
  const todo = document.createElement("div");
  todo.classList.add("todo");

  const todoTitle = document.createElement("h3");
  todoTitle.innerText = text;
  todo.appendChild(todoTitle);

  const doneBtn = document.createElement("button");
  doneBtn.classList.add("finish-todo");
  doneBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
  todo.appendChild(doneBtn);

  const editBtn = document.createElement("button");
  editBtn.classList.add("edit-todo");
  editBtn.innerHTML = '<i class="fa-solid fa-pen"></i>';
  todo.appendChild(editBtn);

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("remove-todo");
  deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
  todo.appendChild(deleteBtn);

  todolist.appendChild(todo);

  todoinput.value = "";
  todoinput.focus();
};

const toggleForm = () => {
  editform.classList.toggle("hide");
  todoform.classList.toggle("hide");
  todolist.classList.toggle("hide");
};

// Atualiza a tarefa cujo texto antigo é oldInputValue
const updateTodo = (text) => {
  const todos = document.querySelectorAll(".todo");

  todos.forEach((todo) => {
    const titleEl = todo.querySelector("h3");
    if (!titleEl) return;

    if (titleEl.textContent === oldInputValue) {
      titleEl.textContent = text;
    }
  });
};

// Envio do formulário principal (criar)
todoform.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputvalue = todoinput.value.trim();
  if (inputvalue) saveTodo(inputvalue);
});

// Delegação de evento para os botões dentro das tarefas
document.addEventListener("click", (e) => {
  const targetEl = e.target;
  const parentEl = targetEl.closest(".todo");

  const finishBtn = targetEl.closest(".finish-todo");
  const deleteBtn = targetEl.closest(".remove-todo");
  const editBtn = targetEl.closest(".edit-todo");

  // Finalizar tarefa
  if (finishBtn && parentEl) {
    parentEl.classList.toggle("done");
    return;
  }

  // Remover tarefa
  if (deleteBtn && parentEl) {
    parentEl.remove();
    return;
  }

  // Editar tarefa (abrir form de edição e preencher input)
  if (editBtn && parentEl) {
    const todoTitle = parentEl.querySelector("h3").textContent;
    toggleForm();
    editinput.value = todoTitle;
    oldInputValue = todoTitle;
    return;
  }
});

// Cancelar edição
if (canceleditbtn) {
  canceleditbtn.addEventListener("click", (e) => {
    e.preventDefault();
    editinput.value = "";
    toggleForm();
  });
}

// Salvar edição
editform.addEventListener("submit", (e) => {
  e.preventDefault();

  const editInputValue = editinput.value.trim();
  if (editInputValue) {
    updateTodo(editInputValue);
  }
  editinput.value = "";
  toggleForm();
});


// === PESQUISAR E FILTRAR JUNTOS ===
const searchInput = document.querySelector("#search-input");
const filterSelect = document.querySelector("#filter-select");

searchInput.addEventListener("input", () => {
  applyFilters();
});

filterSelect.addEventListener("change", () => {
  applyFilters();
});

function applyFilters() {
  const searchValue = searchInput.value.toLowerCase();
  const filterValue = filterSelect.value;
  const todos = document.querySelectorAll(".todo");

  todos.forEach((todo) => {
    const title = todo.querySelector("h3").innerText.toLowerCase();
    const isDone = todo.classList.contains("done");

    // Primeiro, verifica se o título bate com o que foi digitado
    const matchesSearch = title.includes(searchValue);

    // Depois, aplica o filtro (todos, feitos, a fazer)
    let matchesFilter = false;
    switch (filterValue) {
      case "all":
        matchesFilter = true;
        break;
      case "done":
        matchesFilter = isDone;
        break;
      case "todo":
        matchesFilter = !isDone;
        break;
    }

    // Exibe só se passar nos dois testes
    if (matchesSearch && matchesFilter) {
      todo.style.display = "flex";
    } else {
      todo.style.display = "none";
    }
  });
}


