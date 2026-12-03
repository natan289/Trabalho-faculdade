// ========================================
// NEXTSTAGE TECHNOLOGY
// Arquivo: script.js
// ========================================


// ========================================
// VALIDAÇÃO DO FORMULÁRIO DE CONTATO
// ========================================

const formulario = document.getElementById("formContato");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const campoEmail = document.getElementById("email");
        const email = campoEmail.value.trim();
        const assunto = document.getElementById("assunto").value;
        const mensagem = document.getElementById("mensagem").value.trim();

        if (nome.length < 3) {
            alert("Digite seu nome completo corretamente.");
            return;
        }

        if (email === "") {
            alert("Preencha o campo de e-mail.");
            return;
        }

        if (!campoEmail.checkValidity()) {
            alert("Digite um endereço de e-mail válido.");
            return;
        }

        if (assunto === "") {
            alert("Selecione um assunto.");
            return;
        }

        if (mensagem.length < 10) {
            alert("Sua mensagem precisa ter pelo menos 10 caracteres.");
            return;
        }

        alert("Obrigado, " + nome + "! Seus dados foram preenchidos corretamente.");

        formulario.reset();

    });

}


// ========================================
// INTERAÇÃO DOS PRODUTOS
// ========================================

function mostrarProduto(nomeProduto) {

    alert("Você selecionou: " + nomeProduto +
    ". Em breve teremos mais informações sobre este produto!");

}


// ========================================
// GALERIA DE IMAGENS DOS PRODUTOS
// ========================================

function trocarImagem(idImagem, novaImagem) {

    const imagem = document.getElementById(idImagem);

    if (imagem) {
        imagem.src = novaImagem;
    }

}


// ========================================
// PESQUISA, FILTROS E ORDENAÇÃO
// ========================================

const campoPesquisa = document.getElementById("pesquisaProduto");

const botoesFiltro = document.querySelectorAll(".filtro-btn");

const listaProdutos = document.getElementById("listaProdutos");

const produtos = listaProdutos
    ? Array.from(listaProdutos.querySelectorAll(".produto"))
    : [];

const contadorProdutos = document.getElementById("contadorProdutos");

const mensagemSemProduto = document.getElementById("nenhumProduto");

const campoOrdenacao = document.getElementById("ordenarProdutos");

let categoriaSelecionada = "todos";


// GUARDA A ORDEM ORIGINAL DOS PRODUTOS

produtos.forEach(function(produto, indice) {

    produto.dataset.ordemOriginal = indice;

});


// CONVERTE O PREÇO DO PRODUTO EM NÚMERO

function obterPreco(produto) {

    const textoPreco = produto.querySelector("p");

    if (!textoPreco) {
        return 0;
    }

    const preco = textoPreco.textContent
        .replace("R$", "")
        .replace(/\./g, "")
        .replace(",", ".")
        .trim();

    return Number(preco) || 0;

}


// OBTÉM O NOME DO PRODUTO

function obterNome(produto) {

    const titulo = produto.querySelector("h3");

    return titulo
        ? titulo.textContent.trim()
        : "";

}


// ORDENA OS PRODUTOS

function ordenarProdutos() {

    if (!listaProdutos || produtos.length === 0) {
        return;
    }

    const ordem = campoOrdenacao
        ? campoOrdenacao.value
        : "padrao";

    const produtosOrdenados = [...produtos];

    produtosOrdenados.sort(function(a, b) {

        if (ordem === "menor-preco") {
            return obterPreco(a) - obterPreco(b);
        }

        if (ordem === "maior-preco") {
            return obterPreco(b) - obterPreco(a);
        }

        if (ordem === "nome") {
            return obterNome(a).localeCompare(
                obterNome(b),
                "pt-BR"
            );
        }

        return Number(a.dataset.ordemOriginal) -
               Number(b.dataset.ordemOriginal);

    });

    produtosOrdenados.forEach(function(produto) {

        listaProdutos.appendChild(produto);

    });

}


// FILTRA OS PRODUTOS

function filtrarProdutos() {

    if (!campoPesquisa || produtos.length === 0) {
        return;
    }

    const pesquisa = campoPesquisa.value
        .trim()
        .toLocaleLowerCase("pt-BR");

    let quantidadeVisivel = 0;

    produtos.forEach(function(produto) {

        const nomeProduto = produto.textContent
            .toLocaleLowerCase("pt-BR");

        const categoriaProduto = produto.dataset.categoria;

        const correspondePesquisa =
            nomeProduto.includes(pesquisa);

        const correspondeCategoria =
            categoriaSelecionada === "todos" ||
            categoriaProduto === categoriaSelecionada;

        const mostrar =
            correspondePesquisa && correspondeCategoria;

        produto.style.display = mostrar ? "" : "none";

        if (mostrar) {
            quantidadeVisivel++;
        }

    });

    if (contadorProdutos) {

        contadorProdutos.textContent =
            "Exibindo " + quantidadeVisivel +
            (quantidadeVisivel === 1 ? " produto" : " produtos");

    }

    if (mensagemSemProduto) {

        mensagemSemProduto.style.display =
            quantidadeVisivel === 0 ? "block" : "none";

    }

}


// EVENTO DA PESQUISA

if (campoPesquisa) {

    campoPesquisa.addEventListener("input", filtrarProdutos);

}


// EVENTOS DOS FILTROS

botoesFiltro.forEach(function(botao) {

    botao.addEventListener("click", function() {

        categoriaSelecionada = botao.dataset.categoria;

        botoesFiltro.forEach(function(item) {

            item.classList.remove("ativo");

        });

        botao.classList.add("ativo");

        filtrarProdutos();

    });

});


// EVENTO DA ORDENAÇÃO

if (campoOrdenacao) {

    campoOrdenacao.addEventListener("change", function() {

        ordenarProdutos();

    });

}


// ORGANIZAÇÃO INICIAL

if (produtos.length > 0) {

    ordenarProdutos();

    filtrarProdutos();

}


// ========================================
// CARRINHO DE COMPRAS
// ========================================

const CHAVE_CARRINHO = "nextstageCarrinho";

let carrinho = [];


// CARREGA O CARRINHO SALVO NO NAVEGADOR

function carregarCarrinho() {

    try {

        const dadosSalvos = localStorage.getItem(CHAVE_CARRINHO);

        carrinho = dadosSalvos ? JSON.parse(dadosSalvos) : [];

        if (!Array.isArray(carrinho)) {
            carrinho = [];
        }

    } catch (erro) {

        carrinho = [];

    }

}


// SALVA O CARRINHO NO NAVEGADOR

function salvarCarrinho() {

    localStorage.setItem(
        CHAVE_CARRINHO,
        JSON.stringify(carrinho)
    );

}


// FORMATA VALORES EM REAIS

function formatarMoeda(valor) {

    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}


// ATUALIZA A QUANTIDADE NO ÍCONE DO CARRINHO

function atualizarQuantidadeCarrinho() {

    const indicador = document.getElementById("quantidadeCarrinho");

    const quantidade = carrinho.reduce(function(total, item) {

        return total + item.quantidade;

    }, 0);

    if (indicador) {
        indicador.textContent = quantidade;
    }

}


// ADICIONA UM PRODUTO

function adicionarAoCarrinho(nome, preco, imagem) {

    const produtoExistente = carrinho.find(function(item) {

        return item.nome === nome;

    });

    if (produtoExistente) {

        produtoExistente.quantidade++;

    } else {

        carrinho.push({
            nome: nome,
            preco: preco,
            imagem: imagem,
            quantidade: 1
        });

    }

    salvarCarrinho();
    atualizarCarrinho();

    alert(nome + " foi adicionado ao carrinho!");

}


// BOTÕES DE ADICIONAR AO CARRINHO

const botoesAdicionar = document.querySelectorAll(".adicionar-carrinho");

botoesAdicionar.forEach(function(botao) {

    botao.addEventListener("click", function() {

        const nome = botao.dataset.nome;
        const preco = Number(botao.dataset.preco);
        const imagem = botao.dataset.imagem;

        if (!nome || !preco || !imagem) {
            alert("Não foi possível adicionar este produto.");
            return;
        }

        adicionarAoCarrinho(nome, preco, imagem);

    });

});


// ATUALIZA A ÁREA DO CARRINHO

function atualizarCarrinho() {

    atualizarQuantidadeCarrinho();

    const listaCarrinho = document.getElementById("listaCarrinho");
    const carrinhoVazio = document.getElementById("carrinhoVazio");
    const totalItens = document.getElementById("totalItensCarrinho");
    const valorTotal = document.getElementById("valorTotalCarrinho");

    if (!listaCarrinho) {
        return;
    }

    listaCarrinho.innerHTML = "";

    let quantidadeTotal = 0;
    let valorTotalCompra = 0;

    carrinho.forEach(function(item, indice) {

        quantidadeTotal += item.quantidade;
        valorTotalCompra += item.preco * item.quantidade;

        const linha = document.createElement("div");
        linha.className = "item-carrinho";

        const imagem = document.createElement("img");
        imagem.src = item.imagem;
        imagem.alt = item.nome;

        const informacoes = document.createElement("div");
        informacoes.className = "informacoes-carrinho";

        const nome = document.createElement("h3");
        nome.textContent = item.nome;

        const preco = document.createElement("p");
        preco.textContent = formatarMoeda(item.preco);

        const quantidade = document.createElement("p");
        quantidade.textContent = "Quantidade: " + item.quantidade;

        informacoes.appendChild(nome);
        informacoes.appendChild(preco);
        informacoes.appendChild(quantidade);

        const controles = document.createElement("div");
        controles.className = "controles-carrinho";

        const diminuir = document.createElement("button");
        diminuir.type = "button";
        diminuir.textContent = "−";
        diminuir.dataset.acao = "diminuir";
        diminuir.dataset.indice = indice;
        diminuir.setAttribute("aria-label", "Diminuir quantidade");

        const aumentar = document.createElement("button");
        aumentar.type = "button";
        aumentar.textContent = "+";
        aumentar.dataset.acao = "aumentar";
        aumentar.dataset.indice = indice;
        aumentar.setAttribute("aria-label", "Aumentar quantidade");

        const remover = document.createElement("button");
        remover.type = "button";
        remover.textContent = "Remover";
        remover.dataset.acao = "remover";
        remover.dataset.indice = indice;

        controles.appendChild(diminuir);
        controles.appendChild(aumentar);
        controles.appendChild(remover);

        linha.appendChild(imagem);
        linha.appendChild(informacoes);
        linha.appendChild(controles);

        listaCarrinho.appendChild(linha);

    });

    if (carrinhoVazio) {
        carrinhoVazio.style.display =
            carrinho.length === 0 ? "block" : "none";
    }

    if (totalItens) {
        totalItens.textContent = quantidadeTotal;
    }

    if (valorTotal) {
        valorTotal.textContent = formatarMoeda(valorTotalCompra);
    }

}


// AÇÕES DOS BOTÕES DO CARRINHO

const listaCarrinho = document.getElementById("listaCarrinho");

if (listaCarrinho) {

    listaCarrinho.addEventListener("click", function(event) {

        const botao = event.target.closest("button");

        if (!botao) {
            return;
        }

        const acao = botao.dataset.acao;
        const indice = Number(botao.dataset.indice);

        if (!carrinho[indice]) {
            return;
        }

        if (acao === "aumentar") {

            carrinho[indice].quantidade++;

        }

        if (acao === "diminuir") {

            carrinho[indice].quantidade--;

            if (carrinho[indice].quantidade <= 0) {
                carrinho.splice(indice, 1);
            }

        }

        if (acao === "remover") {

            carrinho.splice(indice, 1);

        }

        salvarCarrinho();
        atualizarCarrinho();

    });

}


// BOTÃO PARA LIMPAR O CARRINHO

const botaoLimparCarrinho = document.getElementById("limparCarrinho");

if (botaoLimparCarrinho) {

    botaoLimparCarrinho.addEventListener("click", function() {

        if (carrinho.length === 0) {
            return;
        }

        const confirmar = confirm("Deseja remover todos os produtos do carrinho?");

        if (confirmar) {

            carrinho = [];

            salvarCarrinho();
            atualizarCarrinho();

        }

    });

}


// INICIALIZA O CARRINHO EM TODAS AS PÁGINAS

carregarCarrinho();
atualizarCarrinho();