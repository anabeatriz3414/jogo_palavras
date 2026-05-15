// LISTA DE PALAVRAS DO JOGO
const palavras = [
    { palavra: "FLOR", dica: "🌺 Nasce no jardim, é colorida e cheirosa" },
    { palavra: "AMOR", dica: "💖 Sentimento que faz o coração bater mais forte" },
    { palavra: "LUZ", dica: "✨ Ilumina a escuridão e traz clareza" },
    { palavra: "PAZ", dica: "🕊️ Harmonia e tranquilidade mundial" },
    { palavra: "SOL", dica: "☀️ Estrela que aquece nosso planeta" },
    { palavra: "MAR", dica: "🌊 Imenso, azul e cheio de vida" },
    { palavra: "CÉU", dica: "🌌 Onde as estrelas brilham à noite" },
    { palavra: "VIDA", dica: "🌸 O maior presente que temos" },
    { palavra: "SONHO", dica: "💭 Desejo que queremos realizar" },
    { palavra: "FELIZ", dica: "😊 Estado de quem está contente" }
];

let jogoAtual = {
    nickname: "",
    palavraSecreta: "",
    palavraAtual: [],
    dica: "",
    erros: 0,
    letrasTentadas: [],
    jogoAtivo: false,
    venceu: false
};

// AGUARDAR CARREGAR
document.addEventListener('DOMContentLoaded', () => {

    document.getElementById('comecar-btn')
        .addEventListener('click', iniciarJogo);

    document.getElementById('enviar-btn')
        .addEventListener('click', tentarLetra);

    document.getElementById('reset-btn')
        .addEventListener('click', reiniciarJogo);

    // ENTER NO NICKNAME
    document.getElementById('nickname-input')
        .addEventListener('keypress', (e) => {
            if (e.key === 'Enter') iniciarJogo();
        });

    // ENTER NA LETRA
    document.getElementById('letter-input')
        .addEventListener('keypress', (e) => {
            if (e.key === 'Enter') tentarLetra();
        });
});

// INICIAR JOGO
function iniciarJogo() {

    const nickname =
        document.getElementById('nickname-input').value.trim();

    if (!nickname) {
        alert("Digite seu nickname!");
        return;
    }

    // REMOVER TEMAS ANTIGOS
    document.body.classList.remove("vitoria");
    document.body.classList.remove("derrota");

    // ESCOLHER PALAVRA
    const palavraAleatoria =
        palavras[Math.floor(Math.random() * palavras.length)];

    jogoAtual = {
        nickname: nickname,
        palavraSecreta: palavraAleatoria.palavra,
        palavraAtual: Array(palavraAleatoria.palavra.length).fill("_"),
        dica: palavraAleatoria.dica,
        erros: 0,
        letrasTentadas: [],
        jogoAtivo: true,
        venceu: false
    };

    // MOSTRAR TELA
    document.getElementById('setup-container')
        .classList.add('hidden');

    document.getElementById('game-container')
        .classList.remove('hidden');

    // MOSTRAR INFO
    document.getElementById('player-display')
        .innerText = nickname;

    document.getElementById('hint-display')
        .innerText = jogoAtual.dica;

    atualizarTelaPalavra();

    // LIMPAR LETRAS ERRADAS
    document.getElementById('wrong-letters-container')
        .innerHTML = "";

    // RESETAR ERROS
    for (let i = 0; i < 4; i++) {
        document.getElementById(`error-${i}`)
            .classList.remove('active');
    }

    // LIMPAR MENSAGEM
    document.getElementById('game-message').innerText = "";

    // HABILITAR INPUT
    const letterInput =
        document.getElementById('letter-input');

    letterInput.disabled = false;
    letterInput.value = "";
    letterInput.focus();

    // ESCONDER BOTÃO
    document.getElementById('reset-btn')
        .classList.add('hidden');
}

// MOSTRAR PALAVRA
function atualizarTelaPalavra() {

    const container =
        document.getElementById('word-display');

    container.innerHTML = "";

    for (let i = 0; i < jogoAtual.palavraAtual.length; i++) {

        const slot = document.createElement('div');

        slot.className = 'word-slot';

        slot.id = `slot-${i}`;

        slot.innerText =
            jogoAtual.palavraAtual[i] === "_"
                ? ""
                : jogoAtual.palavraAtual[i];

        container.appendChild(slot);
    }
}

// TENTAR LETRA
function tentarLetra() {

    if (!jogoAtual.jogoAtivo) {
        alert("O jogo já acabou!");
        return;
    }

    const input =
        document.getElementById('letter-input');

    const letra =
        input.value.toUpperCase();

    input.value = "";
    input.focus();

    if (!letra) {
        alert("Digite uma letra!");
        return;
    }

    if (!/^[A-ZÀ-Ú]$/i.test(letra)) {
        alert("Digite apenas letras!");
        return;
    }

    if (jogoAtual.letrasTentadas.includes(letra)) {
        alert(`Você já tentou "${letra}"`);
        return;
    }

    jogoAtual.letrasTentadas.push(letra);

    let acertou = false;

    const posicoes = [];

    // VERIFICAR LETRA
    for (let i = 0; i < jogoAtual.palavraSecreta.length; i++) {

        if (jogoAtual.palavraSecreta[i] === letra) {

            acertou = true;

            posicoes.push(i);

            jogoAtual.palavraAtual[i] = letra;
        }
    }

    // ACERTOU
    if (acertou) {

        tocarSom(880);

        document.getElementById('game-message')
            .innerText = "✨ Acertou!";

        document.getElementById('game-message')
            .style.color = "#4da6d9";

        // ATUALIZAR LETRAS
        posicoes.forEach(pos => {

            const slot =
                document.getElementById(`slot-${pos}`);

            if (slot) {
                slot.innerText = letra;
            }
        });

        // GANHOU?
        const palavraCompleta =
            jogoAtual.palavraAtual.join("")
            === jogoAtual.palavraSecreta;

        if (palavraCompleta) {

            jogoAtual.jogoAtivo = false;

            jogoAtual.venceu = true;

            // TEMA AZUL
            document.body.classList.add("vitoria");

            document.getElementById('game-message')
                .innerHTML =
                `💙 PARABÉNS! Você venceu! A palavra era ${jogoAtual.palavraSecreta} 💙`;

            document.getElementById('reset-btn')
                .classList.remove('hidden');

            document.getElementById('letter-input')
                .disabled = true;
        }

    } else {

        // ERROU
        tocarSom(440);

        jogoAtual.erros++;

        document.getElementById('game-message')
            .innerText = "🌸 Errou...";

        document.getElementById('game-message')
            .style.color = "#d95d8a";

        // LETRA ERRADA
        const wrongContainer =
            document.getElementById('wrong-letters-container');

        const letraErradaSpan =
            document.createElement('span');

        letraErradaSpan.className = 'wrong-letter';

        letraErradaSpan.innerText = letra;

        wrongContainer.appendChild(letraErradaSpan);

        // CONTADOR
        for (let i = 0; i < jogoAtual.erros; i++) {

            document.getElementById(`error-${i}`)
                .classList.add('active');
        }

        // PERDEU?
        if (jogoAtual.erros >= 4) {

            jogoAtual.jogoAtivo = false;

            jogoAtual.venceu = false;

            // TEMA ROSA
            document.body.classList.add("derrota");

            document.getElementById('game-message')
                .innerHTML =
                `🌸 Você perdeu! A palavra era ${jogoAtual.palavraSecreta} 🌸`;

            document.getElementById('reset-btn')
                .classList.remove('hidden');

            document.getElementById('letter-input')
                .disabled = true;

            // REVELAR PALAVRA
            for (let i = 0; i < jogoAtual.palavraSecreta.length; i++) {

                const slot =
                    document.getElementById(`slot-${i}`);

                if (slot && slot.innerText === "") {

                    slot.innerText =
                        jogoAtual.palavraSecreta[i];
                }
            }
        }
    }
}

// SOM
function tocarSom(frequencia) {

    try {

        const audioContext =
            new (window.AudioContext || window.webkitAudioContext)();

        const oscillator =
            audioContext.createOscillator();

        const gainNode =
            audioContext.createGain();

        oscillator.connect(gainNode);

        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = frequencia;

        gainNode.gain.value = 0.2;

        oscillator.start();

        gainNode.gain.exponentialRampToValueAtTime(
            0.00001,
            audioContext.currentTime + 0.5
        );

        oscillator.stop(audioContext.currentTime + 0.5);

    } catch (e) {

        console.log("Som não suportado");
    }
}

// REINICIAR
function reiniciarJogo() {

    location.reload();
}