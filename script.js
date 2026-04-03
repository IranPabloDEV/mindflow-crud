// ELEMENTOS DO DOM
const inputTarefa = document.getElementById("inputTarefa");
const selectCategoria = document.getElementById("categoria");
const filtroCategoria = document.getElementById("filtroCategoria");
const buscaInput = document.getElementById("busca");
const mural = document.getElementById("mural");

// DADOS (LOCAL STORAGE)
let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

let idAtual =
  tarefas.length > 0 ? Math.max(...tarefas.map((t) => t.id)) + 1 : 1;

// SALVAR DADOS
function salvarDados() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

// CREATE
function criarTarefa(titulo, categoria) {
  if (!titulo || titulo.trim() === "") {
    alert("Digite uma tarefa válida!");
    return;
  }

  if (titulo.length > 100) {
    alert("Máximo de 100 caracteres!");
    return;
  }

  const novaTarefa = {
    id: idAtual++,
    titulo: titulo.trim(),
    categoria,
  };

  tarefas.push(novaTarefa);
  salvarDados();
  renderizarTarefas();
}

// READ + FILTRO + BUSCA
function listarTarefas() {
  const categoriaFiltro = filtroCategoria.value;
  const busca = buscaInput.value.toLowerCase();

  return tarefas.filter((t) => {
    const matchCategoria =
      categoriaFiltro === "todas" || t.categoria === categoriaFiltro;

    const matchBusca = t.titulo.toLowerCase().includes(busca);

    return matchCategoria && matchBusca;
  });
}

// UPDATE
function atualizarTarefa(id, novoTitulo) {
  const tarefa = tarefas.find((t) => t.id === id);

  if (!tarefa) return;

  if (!novoTitulo || novoTitulo.trim() === "") return;

  tarefa.titulo = novoTitulo.trim();

  salvarDados();
  renderizarTarefas();
}

// DELETE
function deletarTarefa(id) {
  const confirmar = confirm("Deseja excluir essa tarefa?");
  if (!confirmar) return;

  tarefas = tarefas.filter((t) => t.id !== id);

  salvarDados();
  renderizarTarefas();
}

// RENDER
function renderizarTarefas() {
  mural.innerHTML = "";

  const tarefasFiltradas = listarTarefas();

  tarefasFiltradas.forEach((tarefa) => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${tarefa.titulo}</h3>
      <small>${tarefa.categoria}</small>

      <div class="acoes">
        <button onclick="editarTarefa(${tarefa.id})">Editar</button>
        <button class="delete" onclick="deletarTarefa(${tarefa.id})">Excluir</button>
      </div>
    `;

    mural.appendChild(card);
  });
}

// EDITAR
function editarTarefa(id) {
  const tarefa = tarefas.find((t) => t.id === id);
  if (!tarefa) return;

  const novoTitulo = prompt("Editar tarefa:", tarefa.titulo);

  if (!novoTitulo || novoTitulo.trim() === "") return;

  atualizarTarefa(id, novoTitulo);
}

// ADICIONAR (FRONT)
function adicionarTarefa() {
  criarTarefa(inputTarefa.value, selectCategoria.value);

  inputTarefa.value = "";
  inputTarefa.focus();
}

// INICIALIZAÇÃO
document.addEventListener("DOMContentLoaded", renderizarTarefas);
