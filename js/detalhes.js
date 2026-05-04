const params = new URLSearchParams(window.location.search);
const nome = params.get("nome");

const detalhes = document.getElementById("detalhes");
const loading = document.getElementById("loading");

async function carregarDetalhes() {
    try {
        const resposta = await fetch("https://hp-api.onrender.com/api/characters");
        const dados = await resposta.json();

        const p = dados.find(x => x.name === nome);

        loading.style.display = "none";

        detalhes.innerHTML = `
            <div class="detalhes-card">

                <img src="${p.image}" class="detalhes-img">

                <div class="detalhes-nome">${p.name}</div>

                <div class="detalhes-info"><strong>Casa:</strong> ${p.house || "Sem casa"}</div>
                <div class="detalhes-info"><strong>Ator:</strong> ${p.actor}</div>
                <div class="detalhes-info"><strong>Espécie:</strong> ${p.species}</div>
                <div class="detalhes-info"><strong>Patrono:</strong> ${p.patronus || "Não informado"}</div>

                <a href="index.html" class="btn btn-warning btn-voltar">
                    Voltar
                </a>

            </div>
        `;

    } catch (erro) {
        loading.innerHTML = "Erro 😢";
        console.error(erro);
    }
}

carregarDetalhes();