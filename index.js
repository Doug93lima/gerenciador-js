/*
 Projeto: Gerenciador de Tarefas Simples
 Autor: Douglas Lima
 Objetivo: Praticar lógica de programação com JavaScript
*/

// Lista de tarefas
let tarefas = [];

// Função para adicionar tarefa
function adicionarTarefa(descricao) {
    if (descricao === "") {
        console.log("A tarefa não pode estar vazia.");
        return;
    }

    tarefas.push(descricao);
    console.log(`Tarefa adicionada: ${descricao}`);
}

// Função para listar tarefas
function listarTarefas() {
    if (tarefas.length === 0) {
        console.log("Nenhuma tarefa cadastrada.");
        return;
    }

    console.log("Lista de tarefas:");
    for (let i = 0; i < tarefas.length; i++) {
        console.log(`${i + 1} - ${tarefas[i]}`);
    }
}

// Função para remover tarefa
function removerTarefa(indice) {
    if (indice < 1 || indice > tarefas.length) {
        console.log("Índice inválido.");
        return;
    }

    let removida = tarefas.splice(indice - 1, 1);
    console.log(`Tarefa removida: ${removida}`);
}

// Execução de exemplo
adicionarTarefa("Estudar JavaScript");
adicionarTarefa("Criar primeiro projeto no GitHub");
listarTarefas();
removerTarefa(1);
listarTarefas();
