// =====================================
// MÚSICAS ENTRE NÓS
// Sistema principal do jogo
// =====================================

const songs = [

  {
    title: "Barcelona",
    artist: "L7NNON • PK • Mun Ra",

    hint: "Uma faixa para abrir a playlist com atitude e aquela energia que chama a atenção.",

    question: "Se essa música fosse uma lembrança entre vocês, qual seria?",

    options: [
      "Um momento espontâneo e divertido",
      "Uma conversa que ficou na cabeça",
      "Uma indireta cheia de personalidade"
    ],

    note: "Toda playlist tem uma primeira faixa. Essa é a nossa porta de entrada: uma música que pode carregar uma lembrança só de vocês."
  },

  {
    title: "Te esperando",
    artist: "Luan Santana",

    hint: "Uma canção que combina com expectativa, carinho e a vontade de encontrar alguém.",

    question: "Que sentimento essa dedicação poderia querer transmitir?",

    options: [
      "Saudade e vontade de estar perto",
      "A alegria de uma amizade leve",
      "A esperança de viver algo especial"
    ],

    note: "Às vezes, esperar também é uma forma de demonstrar carinho. O significado verdadeiro, claro, pertence a quem escolheu dedicar essa música."
  },

  {
    title: "Relicário",
    artist: "ANAVITÓRIA",

    hint: "Uma faixa delicada, com clima de lembrança preciosa e afeto.",

    question: "Se essa música guardasse um pedacinho da história de vocês, o que seria?",

    options: [
      "Uma memória que dá vontade de reviver",
      "Um detalhe pequeno, mas importante",
      "Uma pessoa que virou parte do cotidiano"
    ],

    note: "Existem pessoas e momentos que a gente guarda com cuidado. Talvez essa música seja um pequeno relicário de uma dessas lembranças."
  },

  {
    title: "Um Beijo",
    artist: "Luan Santana",

    hint: "Uma música com clima de romance, proximidade e gesto de carinho.",

    question: "Qual seria a resposta mais fofa para receber essa dedicação?",

    options: [
      "Mandar outra música de volta",
      "Responder com uma mensagem carinhosa",
      "Guardar a música como algo especial"
    ],

    note: "Uma música pode funcionar como um gesto de carinho. O que vale é a intenção e o conforto das duas em demonstrar o que sentem."
  },

  {
    title: "Incondicional",
    artist: "Luan Santana",

    hint: "Uma faixa que lembra cuidado, presença e sentimentos intensos.",

    question: "O que faz alguém se tornar uma pessoa especial?",

    options: [
      "A forma como cuida dos detalhes",
      "A liberdade de ser quem você é",
      "A presença nos dias bons e difíceis"
    ],

    note: "Carinho também aparece na constância, no respeito e nos pequenos gestos. Cada pessoa demonstra isso de um jeito."
  },

  {
    title: "Girassóis de Van Gogh",
    artist: "Baco",

    hint: "Uma escolha com personalidade, sensibilidade e imagens que ficam na memória.",

    question: "Se essa música tivesse uma cor para representar o que existe entre vocês, qual seria?",

    options: [
      "Amarelo: alegria e calor",
      "Azul: tranquilidade e confiança",
      "Lilás: encanto e delicadeza"
    ],

    note: "Assim como uma obra de arte, uma música pode despertar sensações diferentes em cada pessoa. A interpretação de vocês é o que torna essa faixa única."
  },

  {
    title: "Flor e o Beija-Flor",
    artist: "Henrique & Juliano • Marília Mendonça",

    hint: "Uma faixa marcante, com clima de encontro e sentimento.",

    question: "Qual palavra combina mais com essa música na história de vocês?",

    options: [
      "Encontro",
      "Saudade",
      "Carinho"
    ],

    note: "Algumas canções parecem contar histórias. Talvez essa tenha encontrado um lugar especial na playlist de vocês por algum motivo."
  },

  {
    title: "Dezembro",
    artist: "Arthur Diniz",

    hint: "A última faixa da lista — perfeita para fechar um capítulo e deixar outro em aberto.",

    question: "Se dezembro pudesse deixar uma mensagem para vocês, qual seria?",

    options: [
      "Que venham novas lembranças",
      "Que a gente tenha coragem de conversar",
      "Que tudo aconteça no tempo certo"
    ],

    note: "Chegamos à última faixa, mas uma playlist pode sempre ganhar músicas novas. O próximo capítulo ainda pode ser escrito."
  }

];


// =====================================
// VARIÁVEIS DO JOGO
// =====================================

const $ = id => document.getElementById(id);

let current = 0;
let step = 0;
let score = 0;
let selected = null;

let completed = new Set();
let memories = {};

const home = $("homeScreen");
const game = $("gameScreen");
const final = $("finalScreen");


// =====================================
// NAVEGAÇÃO ENTRE TELAS
// =====================================

function show(element) {

  [home, game, final].forEach(screen => {
    screen.classList.add("hidden");
  });

  element.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// =====================================
// ATUALIZAR PROGRESSO
// =====================================

function updateProgress() {

  $("progressLabel").textContent =
    `${completed.size} de 8 músicas descobertas`;

  $("scoreLabel").textContent =
    `${score} ${score === 1 ? "ponto" : "pontos"}`;

}


// =====================================
// LISTA DE MÚSICAS
// =====================================

function renderPlaylist() {

  $("playlistList").innerHTML = songs.map((song, index) => `

    <div class="track-row
      ${index === current ? "active" : ""}
      ${completed.has(index) ? "done" : ""}">

      <span class="track-index">
        ${String(index + 1).padStart(2, "0")}
      </span>

      <span class="track-name">
        ${completed.has(index) ? "♫" : song.title}
      </span>

      <span class="track-state">
        ${completed.has(index) ? "✓" : index === current ? "♪" : "·"}
      </span>

    </div>

  `).join("");

}


// =====================================
// RENDERIZAR DESAFIOS
// =====================================

function renderChallenge() {

  const song = songs[current];

  selected = null;

  $("trackNumber").textContent =
    String(current + 1).padStart(2, "0");

  $("stepDots").textContent =
    step === 0 ? "● ○ ○" :
    step === 1 ? "● ● ○" :
    "● ● ●";

  $("questionPill").textContent =
    step === 0 ? "PISTA MUSICAL" :
    step === 1 ? "HORA DE SENTIR" :
    "ESCOLHA UMA RESPOSTA";

  let content = "";


  // PRIMEIRA ETAPA

  if (step === 0) {

    content = `

      <p class="song-kicker">
        ♫ FAIXA ${String(current + 1).padStart(2, "0")}
      </p>

      <h3 class="song-title">
        ${song.title}
      </h3>

      <p class="song-artist">
        ${song.artist}
      </p>

      <p class="question-text">
        ${song.hint}
      </p>

      <p class="question-text">
        <strong>Desafio:</strong>
        reconheça a música e pense no motivo
        de ela fazer parte dessa playlist.
      </p>

      <button class="primary-button next-button" id="nextStep">
        Descobrir a pergunta <span>→</span>
      </button>

    `;

  }


  // SEGUNDA ETAPA

  else if (step === 1) {

    content = `

      <p class="song-kicker">
        ${song.title.toUpperCase()}
      </p>

      <h3 class="song-title">
        O que ela quis dizer?
      </h3>

      <p class="question-text">
        ${song.question}
      </p>

      <div class="answer-list">

        ${song.options.map((option, index) => `

          <button
            class="answer-option"
            data-answer="${index}">

            ${String.fromCharCode(65 + index)}.
            &nbsp;${option}

          </button>

        `).join("")}

      </div>

      <button
        class="primary-button next-button"
        id="confirmAnswer"
        disabled>

        Confirmar resposta <span>→</span>

      </button>

    `;

  }


  // TERCEIRA ETAPA

  else {

    content = `

      <p class="song-kicker">
        UMA NOTINHA SOBRE ESSA FAIXA
      </p>

      <h3 class="song-title">
        Cada música tem seu jeito de falar.
      </h3>

      <p class="question-text">
        ${song.note}
      </p>

      <p class="question-text">
        Agora, se quiser, deixe uma lembrança
        ou uma mensagem que essa música desperta.
      </p>

      <button class="primary-button next-button" id="unlockSong">

        Desbloquear lembrança <span>→</span>

      </button>

    `;

  }


  $("challengeArea").innerHTML = content;

  $("feedback").textContent = "";


  // EVENTO DA PRIMEIRA ETAPA

  if (step === 0) {

    $("nextStep").onclick = () => {

      step = 1;

      renderChallenge();

    };

  }


  // EVENTOS DAS RESPOSTAS

  if (step === 1) {

    document.querySelectorAll(".answer-option")
      .forEach(button => {

        button.onclick = () => {

          selected = Number(button.dataset.answer);

          document.querySelectorAll(".answer-option")
            .forEach(option => {

              option.classList.toggle(
                "selected",
                option === button
              );

            });

          $("confirmAnswer").disabled = false;

        };

      });


    $("confirmAnswer").onclick = () => {

      if (selected === null) return;

      score++;

      step = 2;

      renderChallenge();

      updateProgress();

    };

  }


  // EVENTO DA TERCEIRA ETAPA

  if (step === 2) {

    $("unlockSong").onclick = openMemory;

  }


  renderPlaylist();

  updateProgress();

}


// =====================================
// ABRIR JANELA DE LEMBRANÇA
// =====================================

function openMemory() {

  const song = songs[current];

  $("modalTitle").textContent =
    `${song.title} ♡`;

  $("modalText").textContent =
    song.note;

  $("memoryInput").value =
    memories[current] || "";

  $("memoryModal").classList.remove("hidden");

}


// =====================================
// FECHAR JANELA E AVANÇAR
// =====================================

function closeMemory() {

  memories[current] =
    $("memoryInput").value.trim();

  completed.add(current);

  $("memoryModal").classList.add("hidden");

  updateProgress();

  renderPlaylist();


  if (current < songs.length - 1) {

    current++;

    step = 0;

    renderChallenge();

  }

  else {

    show(final);

  }

}


// =====================================
// INICIAR JOGO
// =====================================

$("startButton").onclick = () => {

  show(game);

  renderChallenge();

};


// =====================================
// CONTINUAR APÓS LEMBRANÇA
// =====================================

$("continueButton").onclick = closeMemory;


// =====================================
// FECHAR MODAL
// =====================================

$("closeModal").onclick = () => {

  $("memoryModal").classList.add("hidden");

};

$("memoryModal").addEventListener("click", event => {

  if (event.target === $("memoryModal")) {

    $("memoryModal").classList.add("hidden");

  }

});


// =====================================
// SALVAR LEMBRANÇAS
// =====================================

$("saveFinalButton").onclick = () => {

  const value = $("finalAnswer").value.trim();

  try {

    localStorage.setItem(
      "musicasEntreNosFinal",
      value
    );

    localStorage.setItem(
      "musicasEntreNosMemories",
      JSON.stringify(memories)
    );

  }

  catch (error) {

    console.error("Não foi possível salvar:", error);

  }

  $("savedMessage").textContent =
    "Sua lembrança ficou guardada neste dispositivo. ♡";

};


// =====================================
// REINICIAR JOGO
// =====================================

function restart() {

  current = 0;
  step = 0;
  score = 0;

  completed = new Set();

  memories = {};

  $("finalAnswer").value = "";

  $("savedMessage").textContent = "";

  show(home);

  updateProgress();

}


// =====================================
// BOTÕES FINAIS
// =====================================

$("replayButton").onclick = restart;

$("resetButton").onclick = () => {

  if (confirm("Quer recomeçar a playlist? O progresso desta rodada será reiniciado.")) {

    restart();

  }

};


// =====================================
// INICIALIZAÇÃO
// =====================================

updateProgress();