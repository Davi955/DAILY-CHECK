
const key = "8334b79288ff7e5f3f4e432d5d982a91";

function colocarDadosNaTela(dados) {
    const cidade = document.querySelector(".cidade");
    if (!cidade) return;

    cidade.innerHTML = "Tempo em " + dados.name;
    document.querySelector(".temp").innerHTML = Math.floor(dados.main.temp) + "ºC";
    document.querySelector(".texto-previsao").innerHTML = dados.weather[0].description;
    document.querySelector(".umidade").innerHTML = "Umidade " + dados.main.humidity + "%";
    document.querySelector(".img-previsao").src =
        "https://openweathermap.org/img/wn/" + dados.weather[0].icon + ".png";
}

async function buscarCidade(cidade) {
    const resposta = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cidade}&appid=${key}&units=metric&lang=pt_br`
    );

    const dados = await resposta.json();

    if (dados.cod != 200) {
        alert("Cidade não encontrada!");
        return;
    }

    colocarDadosNaTela(dados);
}

function cliqueiNoBotao() {
    const cidade = document.querySelector(".input-cidade").value;
    buscarCidade(cidade);
}


let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvarTarefa() {
    const tarefa = {
        nome: nome.value,
        inicio: inicio.value,
        fim: fim.value,
        imagem: imagem.value,
        descricao: descricao.value
    };

    tarefas.push(tarefa);

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

    listar();
    listarCards();

    modal.classList.add("oculto");
}

function listar() {
    const lista = document.getElementById("lista");
    if (!lista) return;

    lista.innerHTML = "";

    tarefas.forEach((t, index) => {
        const div = document.createElement("div");
        div.classList.add("item-tarefa");

        div.innerHTML = `
            <h3>${t.nome}</h3>
            <p><b>Início:</b> ${t.inicio}</p>
            <p><b>Fim:</b> ${t.fim}</p>
            <p>${t.descricao}</p>

            <button onclick="excluirTarefa(${index})">Excluir</button>
        `;

        lista.appendChild(div);
    });
}

// CARDS (home)
function listarCards() {
    const cards = document.getElementById("cards");
    if (!cards) return;

    cards.innerHTML = "";

    tarefas.forEach((t, index) => {
        const div = document.createElement("div");
        div.classList.add("card");

        div.innerHTML = `
            <img src="${t.imagem && t.imagem.startsWith('http') 
                ? t.imagem 
                : 'https://loremflickr.com/200/150/task'}">

            <h3>${t.nome}</h3>

            <p><b>Início:</b> ${t.inicio}</p>
            <p><b>Fim:</b> ${t.fim}</p>

            <p>${t.descricao}</p>

            <button onclick="excluirTarefa(${index})" style="margin-top:10px;">
                Excluir
            </button>
        `;

        cards.appendChild(div);
    });
}

function excluirTarefa(index) {
    tarefas.splice(index, 1);

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

    listar();
    listarCards();
}

document.addEventListener("DOMContentLoaded", () => {
    listar();
    listarCards();
});