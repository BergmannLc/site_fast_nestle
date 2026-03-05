// 1. Configuração de Contatos Oficiais [cite: 2, 20]
const contatos = {
    cadastro: "5524993050786", 
    vendas: ["5524993063108", "5524992505268"], // Seus números de VDI
    financeiro: "5524993177109",
    dp_rh: "5524992504226", 
    transito: "5524993178247", 
    pedidos: ["5524992434226", "5524993059099"] // Seus números de Pedidos/Status
};

// Função auxiliar para selecionar um número aleatório quando houver mais de um
function selecionarNumero(lista) {
    if (Array.isArray(lista)) {
        return lista[Math.floor(Math.random() * lista.length)];
    }
    return lista;
}

window.onload = function() {
    // Configura o botão da Seção Comercial (VDI)
    const btnVdi = document.getElementById('btn-vdi');
    if(btnVdi) {
        const numVenda = selecionarNumero(contatos.vendas);
        btnVdi.href = `https://wa.me/${numVenda}?text=Olá! Já sou cliente e gostaria de realizar um pedido com o VDI.`;
    }
    
    // Configura o botão da Home (topo do site)
    const btnHomeVenda = document.querySelector('.btn-blue');
    if(btnHomeVenda) {
        const numVendaHome = selecionarNumero(contatos.vendas);
        btnHomeVenda.href = `https://wa.me/${numVendaHome}?text=Olá! Gostaria de falar com um vendedor interno.`;
    }
};

// 2. Lógica de Redirecionamento do SAQ [cite: 6, 14]
function direcionarAtendimento() {
    const motivo = document.getElementById('motivo-contato').value;
    let link = "";
    let mensagem = "Olá, venho através do site e gostaria de falar sobre: ";

    switch (motivo) {
        case 'financeiro':
            link = `https://wa.me/${contatos.financeiro}?text=${mensagem}Financeiro.`;
            break;
        case 'trabalhe-conosco':
            link = `https://wa.me/${contatos.dp_rh}?text=${mensagem}Vagas de Emprego / RH.`;
            break;
        case 'transito':
            link = `https://wa.me/${contatos.transito}?text=${mensagem}Ocorrência de Trânsito.`;
            break;
        case 'pedido-status':
            const numPedido = selecionarNumero(contatos.pedidos);
            link = `https://wa.me/${numPedido}?text=${mensagem}Status do meu Pedido.`;
            break;
        default:
            link = `https://wa.me/${contatos.cadastro}?text=Olá, gostaria de informações gerais.`;
    }

    window.open(link, '_blank');
}

// 3. Configuração dos Botões Principais (Home) [cite: 10]
window.onload = function() {
    // Botão Seja Cliente [cite: 7]
    const btnSejaCliente = document.querySelector('.btn-red');
    if(btnSejaCliente) {
        btnSejaCliente.href = `https://wa.me/${contatos.cadastro}?text=Olá! Gostaria de me cadastrar como cliente Fast Broker Nestlé.`;
    }

    // Botão Já sou Cliente (Venda Interna) [cite: 8, 13]
    const btnVendaInterna = document.querySelector('.btn-blue');
    if(btnVendaInterna) {
        const numVenda = selecionarNumero(contatos.vendas);
        btnVendaInterna.href = `https://wa.me/${numVenda}?text=Olá! Já sou cliente e gostaria de realizar um pedido interno.`;
    }
};