const BASE = "https://raw.githubusercontent.com/FabioMusicc/fabiomusic-data/master/partituras/";

let partituras = [];
let instrumentos = {};
let listaCompleta = [];

/* ==========================================
   GERA O CAMINHO DA CAPA
========================================== */

function imagemPartitura(id) {

    return `${BASE}capas/${id}.webp`;

}

/* ==========================================
   CARREGA OS JSON
========================================== */

const lista = document.getElementById("lista");
const pesquisa = document.getElementById("pesquisa");
const filtros = document.querySelectorAll(".filtro");

let categoriaSelecionada = "Todos";

async function carregarDados() {

    try {

        const respostaPartituras =
            await fetch(`${BASE}partituras.json`);

        partituras = await respostaPartituras.json();

        const respostaInstrumentos =
            await fetch(`${BASE}instrumentos.json`);

        instrumentos = await respostaInstrumentos.json();

        listaCompleta = partituras.map(partitura => ({

            ...partitura,

            imagem: imagemPartitura(partitura.id),

            instrumentos: instrumentos[partitura.id] || {}

        }));

        mostrar(listaCompleta);

    }

    catch (erro) {

        console.error(erro);

    }

}
/* =====================================================
   CONTA QUANTAS VERSÕES EXISTEM
===================================================== */

function contarInstrumentos(obj) {

    let total = 0;

    for (const categoria in obj) {

        total += Object.keys(obj[categoria]).length;

    }

    return total;

}

/* =====================================================
   RENDERIZA OS CARDS
===================================================== */

function mostrar(dados) {

    lista.innerHTML = "";

    if (!dados.length) {

        lista.innerHTML = `

            <div class="card">

                <h2>Nenhuma partitura encontrada</h2>

                <p>
                    Tente outro termo de pesquisa.
                </p>

            </div>

        `;

        return;

    }

    dados.forEach((musica, indice) => {

        const totalVersoes =
            contarInstrumentos(musica.instrumentos);

        lista.innerHTML += `

        <div class="card">

            <div class="card-top">

                <img
                    src="${musica.imagem}"
                    alt="${musica.titulo}"
                    class="cover">

                <div class="dados">

                    <h2>${musica.titulo}</h2>

                    <p>${musica.artista}</p>

                    <div class="info">

                        <span>

                            <i class="bi bi-music-note"></i>

                            ${musica.instrumentoPrincipal}

                        </span>

                        <span>

                            <i class="bi bi-star-fill"></i>

                            ${musica.dificuldade}

                        </span>

                        <span>

                            <i class="bi bi-key-fill"></i>

                            ${musica.tonalidade}

                        </span>

                        <span>

                            <i class="bi bi-file-earmark-text"></i>

                            ${musica.paginas} páginas

                        </span>

                    </div>

                    ${musica.destaque
                        ? `<span class="badge">${musica.destaque}</span>`
                        : ""
                    }

                </div>

            </div>

            <div class="bottom">

                <div>

                    <div class="preco">

                        Até ${musica.preco}

                    </div>

                    <div class="total">

                        ${totalVersoes} versões disponíveis

                    </div>

                </div>

                <button
                    class="botao-secundario"
                    onclick="toggleInstrumentos(${indice})">

                    Ver Instrumentos

                </button>

            </div>

            <div
                id="instrumentos-${indice}"
                class="instrumentos">

            </div>

        </div>

        `;

    });

}

/* =====================================================
   PESQUISA
===================================================== */

function filtrar() {

    const texto =
        pesquisa.value.trim().toLowerCase();

    const resultado = listaCompleta.filter(musica => {

        const textoOk =

            musica.titulo.toLowerCase().includes(texto)

            ||

            musica.artista.toLowerCase().includes(texto);

        const categoriaOk =

            categoriaSelecionada === "Todos"

            ||

            musica.instrumentos[categoriaSelecionada];

        return textoOk && categoriaOk;

    });

    mostrar(resultado);

}

/* =====================================================
   MOSTRA / ESCONDE INSTRUMENTOS
===================================================== */

function toggleInstrumentos(indice) {

    const container =
        document.getElementById(`instrumentos-${indice}`);

    if (!container) return;

    if (container.style.display === "block") {

        container.style.display = "none";
        container.innerHTML = "";

        return;

    }

    const musica = listaCompleta[indice];

    let html = "";

    for (const categoria in musica.instrumentos) {

        html += `

        <div class="categoria">

            <h3>${categoria}</h3>

        `;

        const instrumentosCategoria =
            musica.instrumentos[categoria];

        for (const nomeInstrumento in instrumentosCategoria) {

            const lojas =
                instrumentosCategoria[nomeInstrumento];

            html += `

            <div class="instrumento">

                <span>

                    ${nomeInstrumento}

                </span>

                <div class="lojas">

            `;

            for (const nomeLoja in lojas) {

                const loja = lojas[nomeLoja];

                if (!loja.link) continue;

                html += `

                <button

                    class="botao-loja"

                    onclick="window.open('${loja.link}','_blank')">

                    ${loja.icone || "🔗"}

                    ${loja.nome || nomeLoja}

                </button>

                `;

            }

            html += `

                </div>

            </div>

            `;

        }

        html += `

        </div>

        `;

    }

    container.innerHTML = html;

    container.style.display = "block";

}

/* =====================================================
   EVENTO DA PESQUISA
===================================================== */

pesquisa.addEventListener("input", filtrar);

/* =====================================================
   EVENTOS DOS FILTROS
===================================================== */

filtros.forEach(botao => {

    botao.addEventListener("click", () => {

        filtros.forEach(b =>

            b.classList.remove("ativo")

        );

        botao.classList.add("ativo");

        categoriaSelecionada =
            botao.dataset.categoria;

        filtrar();

    });

});

/* =====================================================
   INICIALIZAÇÃO
===================================================== */

carregarDados();