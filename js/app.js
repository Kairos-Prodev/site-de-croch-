const $ = (seletor) => document.querySelector(seletor);

const esc = (valor) =>
  String(valor ?? "").replace(/[&<>"']/g, (caractere) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[caractere]);

let categoriaAtiva = "Todos";

function renderizarCategorias() {
  const categorias = ["Todos", ...new Set(PRODUTOS.map((produto) => produto.categoria))];

  $("#categorias").innerHTML = categorias.map((categoria) => {
    const selecionada = categoria === categoriaAtiva;

    return `
      <button
        type="button"
        class="chip ${selecionada ? "ativo" : ""}"
        aria-pressed="${selecionada}"
        data-categoria="${esc(categoria)}"
      >${esc(categoria)}</button>
    `;
  }).join("");
}

function criarLinkMarketplace(url, nome) {
  try {
    const endereco = new URL(url);
    const dominiosPermitidos = nome === "Shopee"
      ? ["shopee.com.br", "www.shopee.com.br"]
      : ["mercadolivre.com.br", "www.mercadolivre.com.br"];

    if (endereco.protocol !== "https:" || !dominiosPermitidos.includes(endereco.hostname)) {
      return "";
    }

    return `
      <a
        class="link-marketplace"
        href="${esc(endereco.href)}"
        target="_blank"
        rel="noopener noreferrer nofollow"
        aria-label="${nome} — abre em nova aba"
      >${nome}</a>
    `;
  } catch {
    return "";
  }
}

function renderizarProdutos() {
  const termo = $("#busca").value.trim().toLocaleLowerCase("pt-BR");

  const produtosFiltrados = PRODUTOS.filter((produto) => {
    const categoriaCorrespondente =
      categoriaAtiva === "Todos" || produto.categoria === categoriaAtiva;

    const textoProduto = [
      produto.nome,
      produto.descricao,
      produto.categoria
    ].join(" ").toLocaleLowerCase("pt-BR");

    return categoriaCorrespondente && textoProduto.includes(termo);
  });

  const areaProdutos = $("#produtos");
  const avisoResultado = $("#resultado-busca");

  if (produtosFiltrados.length === 0) {
    areaProdutos.innerHTML = '<p class="vazio">Nenhuma peça encontrada. Tente outra busca.</p>';
    avisoResultado.textContent = "Nenhum produto encontrado.";
    return;
  }

  areaProdutos.innerHTML = produtosFiltrados.map((produto) => {
    const links = [
      criarLinkMarketplace(produto.shopeeUrl, "Shopee"),
      criarLinkMarketplace(produto.mercadoLivreUrl, "Mercado Livre")
    ].filter(Boolean);

    return `
      <article class="card" aria-labelledby="titulo-${esc(produto.codigo)}">
        <div
          class="foto-placeholder"
          role="img"
          aria-label="Espaço reservado para a fotografia de ${esc(produto.nome)}. Nenhuma fotografia foi publicada."
        >
          <span aria-hidden="true">▧</span>
          <small aria-hidden="true">Imagem do produto</small>
        </div>

        <div class="info">
          <span class="categoria">${esc(produto.categoria)}</span>
          <h3 id="titulo-${esc(produto.codigo)}">${esc(produto.nome)}</h3>
          <p class="descricao">${esc(produto.descricao)}</p>
          <div class="links-produto">
            ${links.length
              ? links.join("")
              : '<span class="sem-link">Informações ilustrativas</span>'}
          </div>
        </div>
      </article>
    `;
  }).join("");

  avisoResultado.textContent = `${produtosFiltrados.length} ${produtosFiltrados.length === 1 ? "produto encontrado" : "produtos encontrados"}.`;
}

$("#categorias").addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-categoria]");

  if (!botao) {
    return;
  }

  categoriaAtiva = botao.dataset.categoria;
  renderizarCategorias();
  renderizarProdutos();
});

$("#busca").addEventListener("input", renderizarProdutos);

$("#ano").textContent = new Date().getFullYear();

renderizarCategorias();
renderizarProdutos();