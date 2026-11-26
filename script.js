class Produto {
    constructor(nomeProduto, preco, elementoEstoque) {
        this.nome = nomeProduto;
        this.preco = preco;
        this.estoque = 10;
        this.elementoEstoque = elementoEstoque;
    }

    vender() {
        if (this.estoque > 0) {
            this.estoque = this.estoque - 1;
            document.getElementById(this.elementoEstoque).textContent =
                "Estoque: " + this.estoque + (this.estoque === 1 ? " unidade" : " unidades");
            alert("Você comprou: " + this.nome + ". Restam: " + this.estoque);
        } else {
            alert("A skin " + this.nome + " acabou!");
        }
    }
}

const produto1 = new Produto("Lux Elementalista", 45.90, "estoque-lux");
const produto2 = new Produto("Ahri K/DA", 32.90, "estoque-ahri");
const produto3 = new Produto("Yasuo Emissário da Noite", 39.90, "estoque-yasuo");
const produto4 = new Produto("Jinx Guardiã Estelar", 29.90, "estoque-jinx");

function clicouNoBotao1() {
    produto1.vender();
}

function clicouNoBotao2() {
    produto2.vender();
}

function clicouNoBotao3() {
    produto3.vender();
}

function clicouNoBotao4() {
    produto4.vender();
}

function alternarDetalhes(idElemento, botao) {
    const detalhes = document.getElementById(idElemento);
    detalhes.classList.toggle("oculto");

    if (detalhes.classList.contains("oculto")) {
        botao.textContent = "Ver detalhes";
    } else {
        botao.textContent = "Ocultar detalhes";
    }
}
