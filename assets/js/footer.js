console.log("footer.js carregou");

async function carregarFooter() {

    console.log("Iniciando fetch");

    const resposta = await fetch("/fabiomusic/assets/components/footer.html");

    console.log("Status:", resposta.status);

    const html = await resposta.text();

    console.log(html);

    document.getElementById("footer").innerHTML = html;

    document.getElementById("current-year").textContent =
        new Date().getFullYear();
}

carregarFooter();