const lista = document.getElementById("lista");
const loading = document.getElementById("loading");

async function carregarPersonagens() {
    try {
        const resposta = await fetch("https://hp-api.onrender.com/api/characters");
        const dados = await resposta.json();

        loading.style.display = "none";

        dados.slice(0, 20).forEach(p => {
            lista.innerHTML += `
                <div class="col-md-4">
                    <div class="card">
                        <img src="${p.image}" alt="${p.name}">

                        <h5>${p.name}</h5>
                        <p>${p.house || "Sem casa"}</p>

                        <a href="detalhes.html?nome=${encodeURIComponent(p.name)}" class="btn btn-warning">
                            Ver detalhes
                        </a>
                    </div>
                </div>
            `;
        });

    } catch (erro) {
        loading.innerHTML = "Erro ao carregar 😢";
        console.error(erro);
    }
}

carregarPersonagens();