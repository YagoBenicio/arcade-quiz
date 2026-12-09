// Banco de perguntas do quiz 
const perguntas = [
    {
        pergunta: "Em que ano Mario fez sua primeira aparição nos videogames, em Donkey Kong?",
        alternativas: ["1981", "1983", "1985", "1987"],
        correta: 0
    },
    {
        pergunta: "Qual criatura do Minecraft explode ao se aproximar do jogador?",
        alternativas: ["Enderman", "Zumbi", "Esqueleto", "Creeper"],
        correta: 3
    },
    {
        pergunta: "Qual destes jogos é conhecido por seus labirintos e fantasmas?",
        alternativas: ["Pac-Man", "Tetris", "Pong", "Space Invaders"],
        correta: 0
    },
    {
        pergunta: "Qual é a principal cidade do GTA V?",
        alternativas: ["Vice City", "Liberty City", "Los Santos", "San Fierro"],
        correta: 2
    },
    {
        pergunta: "Quem é o protagonista durante a maior parte da história de Red Dead Redemption 2?",
        alternativas: ["John Marston", "Arthur Morgan", "Dutch van der Linde", "Micah Bell"],
        correta: 1
    },
    {
        pergunta: "Qual estúdio desenvolveu Hollow Knight?",
        alternativas: ["Valve", "Ubisoft", "Supergiant Games", "Team Cherry"],
        correta: 3
    },
    {
        pergunta: "Qual é o nome do protagonista de Silent Hill 2?",
        alternativas: ["James Sunderland", "Harry Mason", "Ethan Winters", "Leon Kennedy"],
        correta: 0
    },
    {
        pergunta: "Qual é o nome da protagonista de Celeste?",
        alternativas: ["Hornet", "Mae", "Madeline", "Chell"],
        correta: 2
    },
    {
        pergunta: "Como é conhecida a mansão do primeiro Resident Evil?",
        alternativas: ["Mansão Baker", "Mansão Spencer", "Mansão Ashford", "Mansão Dimitrescu"],
        correta: 1
    },
    {
        pergunta: "Qual é o nome da cidade subaquática do primeiro BioShock?",
        alternativas: ["Columbia", "Atlantis", "Dunwall", "Rapture"],
        correta: 3
    }
];

// Variáveis que controlam a partida
let perguntaAtual = 0;
let pontuacao = 0;
let respondeu = false;

// Elementos HTML utilizados no quiz
const contador = document.getElementById("contador");
const score = document.getElementById("score");
const progresso = document.getElementById("progresso");
const pergunta = document.getElementById("pergunta");
const alternativas = document.getElementById("alternativas");
const feedback = document.getElementById("feedback");
const proxima = document.getElementById("proxima");
const formulario = document.getElementById("form-quiz");

// Alterna entre os painéis do site
function mostrarTela(tela) {

    document.querySelectorAll(".painel").forEach(painel => {
        painel.hidden = true;
    });

    document.getElementById(tela).hidden = false;

    // Destaca o botão da tela atual
    document.querySelectorAll("nav button").forEach(botao => {
        botao.classList.toggle("ativo", botao.dataset.tela === tela);
    });
}

// Eventos dos botões de navegação
document.querySelectorAll("[data-tela]").forEach(botao => {
    botao.addEventListener("click", () => {
        mostrarTela(botao.dataset.tela);
    });
});

// Exibe a tela inicial ao carregar o site
mostrarTela("inicio");

// Inicia uma nova partida
function iniciarQuiz() {
    perguntaAtual = 0
    pontuacao = 0
    respondeu = false

    mostrarTela("quiz");
    carregarPergunta();
}

//Exibe a pergunta a suas alternativas
function carregarPergunta() {
    const atual = perguntas[perguntaAtual];

    respondeu = false;

    contador.textContent = `Pergunta ${perguntaAtual + 1}/${perguntas.length}`;
    score.textContent = `Score: ${pontuacao}`;

    progresso.max = perguntas.length;
    progresso.value = perguntaAtual;

    pergunta.textContent = atual.pergunta;
    alternativas.innerHTML = "";

    feedback.textContent = "";
    feedback.className = "";

    proxima.disabled = true;

    proxima.textContent = perguntaAtual === perguntas.length - 1
        ? "VER RESULTADO"
        : "PRÓXIMA PERGUNTA";

    // Cria os quatro botões de resposta
    atual.alternativas.forEach((texto, indice) => {
        const botao = document.createElement("button");

        botao.type = "button";
        botao.className = "alternativa";
        botao.textContent = `${String.fromCharCode(65 + indice)}. ${texto}`;

        botao.addEventListener("click", () => {
            verificarResposta(indice);
        });

        alternativas.appendChild(botao);
    });
}


// Verifica a alternativa escolhida pelo jogador
function verificarResposta(indice) {
    if (respondeu) {
        return;
    }

    respondeu = true;

    const atual = perguntas[perguntaAtual];
    const botoes = alternativas.querySelectorAll("button");

    // Desabilita as alternativas após a resposta
    botoes.forEach(botao => {
        botao.disabled = true;
    });

    // Destaca a resposta correta
    botoes[atual.correta].classList.add("correta");

    if (indice === atual.correta) {
        pontuacao += 100;

        feedback.textContent = "Resposta correta! +100 pontos";
        feedback.className = "correta";
    } else {
        botoes[indice].classList.add("incorreta");

        feedback.textContent = "Resposta incorreta!";
        feedback.className = "incorreta";
    }

    score.textContent = `Score: ${pontuacao}`;
    progresso.value = perguntaAtual + 1;

    // Libera o avanço para a próxima pergunta
    proxima.disabled = false;
}


// Controla o avanço das perguntas
formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    // Impede o avanço sem responder
    if (!respondeu) {
        return;
    }

    perguntaAtual++;

    if (perguntaAtual < perguntas.length) {
        carregarPergunta();
    } else {
        finalizarQuiz();
    }
});


// Calcula e apresenta o resultado da partida
function finalizarQuiz() {
    const acertos = pontuacao / 100;
    const erros = perguntas.length - acertos;
    const porcentagem = Math.round((acertos / perguntas.length) * 100);

    let classificacao;
    let mensagem;

    // Define a classificação do jogador
    if (acertos === 10) {
        classificacao = "Lenda do Arcade!";
        mensagem = "Desempenho perfeito! Você dominou o quiz.";
    } else if (acertos === 9) {
        classificacao = "Mestre gamer!";
        mensagem = "Você conhece muito sobre videogames.";
    } else if (acertos >= 7) {
        classificacao = "Especialista!";
        mensagem = "Você mandou muito bem!";
    } else if (acertos >= 4) {
        classificacao = "Jogador casual!";
        mensagem = "Bom resultado! Continue praticando.";
    } else {
        classificacao = "Iniciante!";
        mensagem = "Não desista! Tente novamente.";
    }

    // Atualiza os elementos da tela de resultado
    document.getElementById("pontuacao-final").textContent = `${pontuacao} PTS`;
    document.getElementById("porcentagem").textContent = `${porcentagem}% de aproveitamento`;
    document.getElementById("acertos").textContent = acertos;
    document.getElementById("erros").textContent = erros;
    document.getElementById("classificacao").textContent = classificacao;
    document.getElementById("mensagem-final").textContent = mensagem;

    salvarRecorde();
    mostrarTela("resultado");
}


// Recupera os dados salvos no navegador
function lerDado(chave) {
    try {
        return Number(localStorage.getItem(chave)) || 0;
    } catch {
        return 0;
    }
}

// Dados do recorde pessoal
let melhorPontuacao = lerDado("arcade-melhor");
let ultimaPontuacao = lerDado("arcade-ultima");
let tentativas = lerDado("arcade-tentativas");

// Salva os resultados da partida
function salvarRecorde() {
    ultimaPontuacao = pontuacao;
    tentativas++;

    if (pontuacao > melhorPontuacao) {
        melhorPontuacao = pontuacao;
    }

    try {
        localStorage.setItem("arcade-melhor", melhorPontuacao);
        localStorage.setItem("arcade-ultima", ultimaPontuacao);
        localStorage.setItem("arcade-tentativas", tentativas);
    } catch {
        console.warn("Não foi possível salvar os recordes.");
    }

    atualizarRecorde();
}

// Atualiza o painel de recordes pessoais
function atualizarRecorde() {
    document.getElementById("melhor-pontuacao").textContent = `${melhorPontuacao} PTS`;
    document.getElementById("ultima-pontuacao").textContent = ultimaPontuacao;
    document.getElementById("tentativas").textContent = tentativas;
}


// Eventos dos botões para iniciar uma partida
document.getElementById("iniciar").addEventListener("click", iniciarQuiz);

document.getElementById("iniciar-instrucoes").addEventListener("click", iniciarQuiz);

document.getElementById("iniciar-recorde").addEventListener("click", iniciarQuiz);

document.getElementById("reiniciar").addEventListener("click", iniciarQuiz);

// Carrega os recordes ao abrir o site
atualizarRecorde();