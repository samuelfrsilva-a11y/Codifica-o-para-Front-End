const filtros = document.querySelector("#filtros");
const busca = document.querySelector("#busca");
const setor = document.querySelector("#setor");
const estado = document.querySelector("#estado");
const equipamentos = document.querySelectorAll(".equipamento");
const tecnico = document.querySelector("#tecnico");
const engenheiro = document.querySelector("#engenheiro");
const ativoOS = document.querySelector("#ativo-os");
const pedido = document.querySelector("#pedido");

function filtrar() {
    let quantidade = 0;
    for (const equipamento of equipamentos) {
        const nome = equipamento.querySelector("h3").textContent;
        const codigo = equipamento.querySelector(".codigo").textContent;
        const area = equipamento.querySelector(".setor").textContent.replace("Setor: ", "");
        const situacao = equipamento.querySelector(".situacao").textContent;
        const texto = (nome + " " + codigo + " " + area).toLowerCase();

        const temTexto = texto.includes(busca.value.trim().toLowerCase());
        const temSetor = setor.value === "" || setor.value === area;
        const temEstado = estado.value === "" || estado.value === situacao;
        equipamento.hidden = !(temTexto && temSetor && temEstado);
        if (!equipamento.hidden) quantidade++;
    }
    document.querySelector("#sem-resultado").hidden = quantidade > 0;
}

filtros.addEventListener("input", filtrar);
filtros.addEventListener("submit", function (evento) {
    evento.preventDefault();
    filtrar();
});
filtros.addEventListener("reset", function () {
    setTimeout(filtrar, 0);
});

function mudarModo(gestao) {
    tecnico.setAttribute("aria-pressed", !gestao);
    engenheiro.setAttribute("aria-pressed", gestao);
    document.querySelector("#visao strong").textContent = gestao
        ? "Visão: Engenheiro (Gestão)"
        : "Visão: Técnico de Manutenção (Tablet Chão de Fábrica)";
    document.querySelector("#resumo").textContent = gestao
        ? "Medições abertas para comparar os equipamentos da linha."
        : "Controles ampliados para toque, alertas críticos em destaque e acesso direto à Ordem de Serviço.";
    for (const equipamento of equipamentos) {
        equipamento.querySelector("details").open = gestao;
    }
}

tecnico.addEventListener("click", function () {
    mudarModo(false);
});

engenheiro.addEventListener("click", function () {
    mudarModo(true);
});

document.querySelector("#inspecionar").addEventListener("click", function () {
    filtros.reset();
    filtrar();
    document.querySelector("#ativo-r-01 details").open = true;
});

for (const equipamento of equipamentos) {
    equipamento.querySelector(".abrir-os").addEventListener("click", function () {
        ativoOS.value = equipamento.querySelector(".codigo").textContent;
        pedido.focus();
    });
}
document.querySelector("#os-urgente").addEventListener("click", function () {
    ativoOS.value = "R-01";
    pedido.value = "Urgente: " + document.querySelector("#ativo-r-01 .setor + p").textContent;
    pedido.focus();
});

document.querySelector("#form-os").addEventListener("submit", function (evento) {
    evento.preventDefault();
    const descricao = pedido.value.trim();
    if (!descricao) {
        pedido.value = "";
        pedido.reportValidity();
        return;
    }
    const item = document.createElement("li");
    item.textContent = ativoOS.value + " — " + descricao;
    document.querySelector("#lista-os").appendChild(item);
    document.querySelector("#retorno").textContent = "OS registrada nesta simulação.";
    pedido.value = "";
});
