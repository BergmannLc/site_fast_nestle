/* ==========================================================================
   CONFIGURAÇÃO DE CONTATOS E LOGÍSTICA DE ATENDIMENTO
   ========================================================================== */

// 1. Definição dos Números Oficiais
const contatos = {
    cadastro: "5524993050786", 
    vendas: ["5524993063108", "5524992505268"], 
    financeiro: "5524993177109",
    dp_rh: "5524992504226", 
    transito: "5524993178247", 
    pedidos: ["5524992434226", "5524993059099"]
};

// 2. Função Auxiliar para Seleção de Número (Rodízio)
function selecionarNumero(lista) {
    if (Array.isArray(lista)) {
        return lista[Math.floor(Math.random() * lista.length)];
    }
    return lista;
}

/* ==========================================================================
   INICIALIZAÇÃO DE LINKS (Executa quando a página carrega)
   ========================================================================== */
window.onload = function() {
    const numVendaAleatorio = selecionarNumero(contatos.vendas);

    // Configura Botão "Seja Cliente" (Botão Vermelho da Home)
    const btnSejaCliente = document.querySelector('.btn-red');
    if (btnSejaCliente) {
        btnSejaCliente.href = `https://wa.me/${contatos.cadastro}?text=Olá! Gostaria de me cadastrar como cliente Fast Broker Nestlé.`;
    }

    // Configura Botão "Já sou Cliente" (Botão Azul da Home / Hero)
    const btnHomeVenda = document.querySelector('.hero .btn-blue');
    if (btnHomeVenda) {
        btnHomeVenda.href = `https://wa.me/${numVendaAleatorio}?text=Olá! Já sou cliente e gostaria de realizar um pedido interno.`;
    }

    // Configura Botão da Seção Comercial (VDI)
    const btnVdi = document.getElementById('btn-vdi');
    if (btnVdi) {
        btnVdi.href = `https://wa.me/${numVendaAleatorio}?text=Olá! Já sou cliente e gostaria de realizar um pedido com o VDI.`;
    }
};

/* ==========================================================================
   LÓGICA DO SAQ (REDIRECIONAMENTO DINÂMICO)
   ========================================================================== */
function direcionarAtendimento() {
    const motivo = document.getElementById('motivo-contato').value;
    let link = "";
    let mensagemBase = "Olá, venho através do site e gostaria de falar sobre: ";

    switch (motivo) {
        case 'financeiro':
            link = `https://wa.me/${contatos.financeiro}?text=${encodeURIComponent(mensagemBase + "Financeiro.")}`;
            break;
        case 'trabalhe-conosco':
            link = `https://wa.me/${contatos.dp_rh}?text=${encodeURIComponent(mensagemBase + "Vagas de Emprego / RH.")}`;
            break;
        case 'transito':
            link = `https://wa.me/${contatos.transito}?text=${encodeURIComponent(mensagemBase + "Ocorrência de Trânsito.")}`;
            break;
        case 'pedido-status':
            const numPedido = selecionarNumero(contatos.pedidos);
            link = `https://wa.me/${numPedido}?text=${encodeURIComponent(mensagemBase + "Status do meu Pedido.")}`;
            break;
        default:
            link = `https://wa.me/${contatos.cadastro}?text=${encodeURIComponent("Olá, gostaria de informações gerais.")}`;
    }

    window.open(link, '_blank');
}