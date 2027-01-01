// Seletor de incômodos
const incomodos = {
    manchas: {
        titulo: "Para manchas",
        texto: "Melasma, mancha de sol e marca de espinha parecem iguais no espelho, mas cada uma pede um cuidado. Por isso a gente olha de perto antes de falar em tratamento.",
        tratamentos: [
            ["Peeling superficial", "A pele descama de leve por alguns dias. Não marque festa nem praia na mesma semana."],
            ["Clareador em casa", "Creme de uso noturno, ajustado conforme a pele responde. Pede paciência: são meses, não dias."],
            ["Protetor e rotina", "Sem protetor todo dia, a mancha tende a voltar. Às vezes o plano começa só por aqui."]
        ]
    },
    acne: {
        titulo: "Para acne e marcas",
        texto: "Espinha ativa e marca antiga são conversas diferentes. Primeiro vem acalmar a pele, depois pensar na marca. Se for caso de dermatologista, a gente encaminha.",
        tratamentos: [
            ["Limpeza de pele", "Tira cravos com calma. O rosto pode ficar vermelho até o dia seguinte."],
            ["Peeling para acne", "Ajuda a controlar a oleosidade, em sessões espaçadas. Não se faz com a pele machucada."],
            ["Microagulhamento", "Para marcas com relevo, e só quando a acne já está controlada."]
        ]
    },
    linhas: {
        titulo: "Para linhas de expressão",
        texto: "Tem linha que só aparece quando você sorri e tem linha que já ficou. Essa diferença muda a conversa.",
        tratamentos: [
            ["Toxina botulínica", "Relaxa o músculo que marca a pele. O efeito é temporário e passa em alguns meses."],
            ["Microagulhamento", "Estimula o colágeno aos poucos. O rosto costuma ficar vermelho por um ou dois dias."],
            ["Retinoide em casa", "Entra devagar na rotina, porque pode irritar no começo. Não é usado na gravidez."]
        ]
    },
    flacidez: {
        titulo: "Para flacidez",
        texto: "A pele perde firmeza com o tempo, e nenhum aparelho faz o papel de uma cirurgia. A gente explica o que dá para esperar de cada opção.",
        tratamentos: [
            ["Radiofrequência", "Aquece a pele de forma controlada. São várias sessões, e a mudança é discreta."],
            ["Ultrassom microfocado", "Age mais fundo e pode incomodar na hora. A resposta leva meses para aparecer."],
            ["Bioestimulador de colágeno", "É injetável e tem contraindicações. Só entra na conversa depois do exame."]
        ]
    },
    pelos: {
        titulo: "Para pelos",
        texto: "A cor da pele e a do pelo mudam o tipo de aparelho, e até se vale a pena fazer.",
        tratamentos: [
            ["Depilação a laser", "Reduz os pelos ao longo de várias sessões. Alguns voltam e pedem manutenção."],
            ["Luz pulsada", "Costuma responder melhor em pelo escuro e pele clara. Com a pele bronzeada, a gente adia."],
            ["Cuidado com pelo encravado", "Esfoliação leve e ajuste no jeito de depilar. Às vezes já basta, sem aparelho."]
        ]
    },
    textura: {
        titulo: "Para textura áspera",
        texto: "Poro aberto, aspereza e pele ressecada se confundem. Traga foto dos produtos que você usa: muitas vezes a causa está ali.",
        tratamentos: [
            ["Limpeza de pele", "Remove cravos e células mortas. A pele pode ficar sensível por um dia."],
            ["Peeling superficial", "Renova a camada de cima aos poucos, em sessões espaçadas e longe do sol forte."],
            ["Hidratação e rotina", "Menos produto e mais constância. É comum o plano começar tirando coisa da rotina."]
        ]
    }
};

const botoesIncomodo = document.querySelectorAll(".seletor-opcao");
const ficha = document.querySelector("#ficha");
const fichaTitulo = document.querySelector("#ficha-titulo");
const fichaTexto = document.querySelector("#ficha-texto");
const fichaLista = document.querySelector("#ficha-lista");
const fichaBotao = document.querySelector("#ficha-botao");
const telaPequena = window.matchMedia("(max-width: 799px)");

function mostrarIncomodo(chave) {
    const incomodo = incomodos[chave];

    campoIncomodo.value = chave;
    atualizarAgendamento();
    fichaTitulo.textContent = incomodo.titulo;
    fichaTexto.textContent = incomodo.texto;
    fichaLista.innerHTML = incomodo.tratamentos
        .map(([nome, descricao]) => `<div><dt>${nome}</dt><dd>${descricao}</dd></div>`)
        .join("");

    ficha.classList.remove("ficha-vazia");
    fichaLista.hidden = false;
    fichaBotao.hidden = false;

    botoesIncomodo.forEach((botao) => {
        botao.setAttribute("aria-pressed", botao.dataset.incomodo === chave);
    });

    if (telaPequena.matches) {
        ficha.scrollIntoView();
    }
}

botoesIncomodo.forEach((botao) => {
    botao.addEventListener("click", () => mostrarIncomodo(botao.dataset.incomodo));
});


// Agendamento
const formAgendar = document.querySelector("#form-agendar");
const campoNome = document.querySelector("#nome");
const campoIncomodo = document.querySelector("#incomodo");
const campoDia = document.querySelector("#dia");
const campoManha = document.querySelector("#manha");
const campoTarde = document.querySelector("#tarde");
const avisoSabado = document.querySelector("#aviso-sabado");
const mensagem = document.querySelector("#mensagem");

function periodoEscolhido() {
    if (campoManha.checked) return campoManha.value;
    if (campoTarde.checked) return campoTarde.value;
    return "";
}

function montarMensagem() {
    const nome = campoNome.value.trim() || "(seu nome)";
    const dia = campoDia.value || "(melhor dia)";
    const periodo = periodoEscolhido() || "(período)";
    let assunto = "para conversar sobre (o que te incomoda)";

    if (campoIncomodo.value === "nao-sei") {
        assunto = "e ainda não sei dizer bem o que me incomoda";
    } else if (campoIncomodo.value) {
        const opcao = campoIncomodo.selectedOptions[0];
        assunto = `para conversar sobre ${opcao.text.toLowerCase()}`;
    }

    return `Oi! Meu nome é ${nome}. Quero marcar uma avaliação ${assunto}. Posso ${dia}, ${periodo}.`;
}

function mostrarErro(campo, temErro) {
    document.querySelector(`#erro-${campo.name}`).hidden = !temErro;

    if (campo.type !== "radio") {
        campo.setAttribute("aria-invalid", temErro);
    }
}

function atualizarAgendamento() {
    const sabado = campoDia.value === "no sábado";

    campoTarde.disabled = sabado;
    avisoSabado.hidden = !sabado;

    if (sabado) {
        campoManha.checked = true;
    }

    if (campoNome.value.trim()) mostrarErro(campoNome, false);
    if (campoIncomodo.value) mostrarErro(campoIncomodo, false);
    if (campoDia.value) mostrarErro(campoDia, false);
    if (periodoEscolhido()) mostrarErro(campoManha, false);

    mensagem.textContent = montarMensagem();
}

function enviarAgendamento(evento) {
    evento.preventDefault();

    const faltando = [];

    if (!campoNome.value.trim()) faltando.push(campoNome);
    if (!campoIncomodo.value) faltando.push(campoIncomodo);
    if (!campoDia.value) faltando.push(campoDia);
    if (!periodoEscolhido()) faltando.push(campoManha);

    if (faltando.length > 0) {
        faltando.forEach((campo) => mostrarErro(campo, true));
        faltando[0].focus();
        return;
    }

    const link = `https://wa.me/?text=${encodeURIComponent(montarMensagem())}`;
    window.open(link, "_blank", "noopener");
}

formAgendar.addEventListener("input", atualizarAgendamento);
formAgendar.addEventListener("submit", enviarAgendamento);
atualizarAgendamento();