
"use strict";

// Clave para el contador en localStorage (distinta al examen anterior)
const COUNTER_KEY = "materialesExamCounter";

// 20 preguntas opción múltiple
const questions = [
  {
    text: "¿Cuál es el criterio internacionalmente aceptado para distinguir una publicación encuadernada extensa de una de menor extensión, como una herramienta de divulgación concisa?",
    options: [
      "El tipo de encuadernación utilizada para asegurar la permanencia del contenido en las bibliotecas.",
      "La intención principal de la publicación, si busca ser informativa concisa o una narrativa profunda.",
      "El número de páginas totales, debiendo contener una cantidad de cincuenta hojas o más impresas.",
      "La temática o el género textual abordado, excluyendo siempre las guías turísticas o catálogos."
    ],
    correct: "C",
    explanation:
      "Según los criterios bibliotecarios internacionales, se considera libro a la publicación que tiene alrededor de 49–50 páginas o más; las de menor extensión se clasifican como folletos u otros materiales."
  },
  {
    text: "Cuando un material didáctico se utiliza para ayudar al alumno a enlazar el contenido nuevo con sus propias vivencias pasadas y experiencias personales, ¿qué función principal está cumpliendo?",
    options: [
      "Cumplir con un objetivo de enseñanza preestablecido por el programa educativo de la asignatura.",
      "Acercar las ideas abstractas de la información a los diversos sentidos, logrando un aprendizaje personal.",
      "Contextualizar al estudiante en un lugar o situación completamente desconocida, como parte de la lección.",
      "Factibilizar una comunicación efectiva y estimulante entre el docente y el estudiante en el aula."
    ],
    correct: "B",
    explanation:
      "Una función clave del material didáctico es hacer más cercanas las ideas abstractas, relacionándolas con experiencias previas del estudiante y favoreciendo un aprendizaje significativo y personal."
  },
  {
    text: "¿Qué porcentaje de retención de datos se considera que se logra en un estudiante al combinar la percepción visual con la percepción auditiva en un proceso de enseñanza?",
    options: [
      "Cerca del diez por ciento del total de los conocimientos que el estudiante asimila solo mediante la lectura.",
      "Aproximadamente la mitad de los datos presentados que se retienen efectivamente después de tres días.",
      "Menos de treinta por ciento de la información recibida si no se realiza además una práctica activa y física.",
      "Un setenta por ciento del contenido si se acompaña de una discusión de las ideas con el grupo de estudio."
    ],
    correct: "B",
    explanation:
      "Diversos estudios de memoria didáctica señalan que las personas recuerdan alrededor del 50 % de lo que ven y oyen en combinación, frente a porcentajes menores si solo leen o solo escuchan."
  },
  {
    text: "Una ventaja clave que ofrecen las herramientas digitales de recreación de ambientes reales, como los simuladores, para el aprendizaje es que permiten al estudiante:",
    options: [
      "Transitar entre modalidades de aprendizaje híbridas y virtuales con una menor dependencia de laboratorios físicos.",
      "Desarrollar un pensamiento crítico exhaustivo sin la necesidad de tener retroalimentación rápida e inmediata.",
      "Entrenar la memoria a largo plazo a través de la repetición asistida de procesos y conceptos complejos.",
      "Fortalecer las habilidades de comunicación social y la participación activa en entornos de equipo."
    ],
    correct: "C",
    explanation:
      "Los simuladores permiten repetir procesos complejos sin riesgo, reforzando la comprensión y la memoria a largo plazo al practicar situaciones cercanas a la realidad."
  },
  {
    text: "¿Qué tipo de medios y materiales didácticos se caracterizan por utilizar la codificación icónica como representación predominante de sus mensajes comunicativos?",
    options: [
      "Los materiales impresos, que se enfocan en códigos verbales como sistema simbólico principal.",
      "Los materiales digitales, que combinan cualquier modalidad de codificación simbólica conocida.",
      "Los medios manipulativos, que se centran en el uso de objetos reales y la acción enactiva.",
      "Los medios audiovisuales, que incluyen imágenes fijas como diapositivas o películas de cine."
    ],
    correct: "D",
    explanation:
      "Los medios audiovisuales utilizan principalmente códigos icónicos (imágenes fijas o en movimiento), que apoyan la comprensión a través de la representación visual."
  },
  {
    text: "Una de las principales desventajas del material impreso como soporte de estudio es que el contenido:",
    options: [
      "No es fácilmente transportable a contextos variados ni utilizable en diferentes circunstancias.",
      "Tiende a presentarse de forma secuenciada, dificultando el acceso inmediato y global a las ideas.",
      "Requiere un coste-eficacia menor para su producción y una actualización muy sencilla y económica.",
      "Carece de la capacidad de presentar la información de manera selectiva según los intereses del lector."
    ],
    correct: "B",
    explanation:
      "El material impreso suele organizar la información de forma lineal y secuencial, lo que puede dificultar una visión global rápida del contenido o saltar entre secciones."
  },
  {
    text: "¿Qué característica principal del material didáctico se relaciona con la necesidad de que los contenidos, actividades y evaluación mantengan una consistencia interna?",
    options: [
      "Que sean coherentes, mostrando congruencia entre los diferentes componentes del diseño instruccional.",
      "Que sean integrales, ofreciendo recomendaciones para orientar el trabajo total del estudiante.",
      "Que sean transferibles y aplicables para posibilitar la retroactiva y proactiva de lo aprendido.",
      "Que sean programados, previendo respuestas específicas para las preguntas fundamentales."
    ],
    correct: "A",
    explanation:
      "La coherencia implica que objetivos, contenidos, actividades y evaluación estén alineados, de modo que todo el material apunte en la misma dirección formativa."
  },
  {
    text: "Considerando la teoría que explica la adquisición de conocimiento por la acción del sujeto a través de estructuras operacionales, ¿cuál es el rol primordial del profesor?",
    options: [
      "Transmitir directamente la solución al problema para que el estudiante adquiera el conocimiento sin dificultad.",
      "Ser un guía que apoya el desarrollo intelectual, creando condiciones óptimas para la interacción con el saber.",
      "Imponer la estructura de pensamiento lógico-formal para que el estudiante alcance la madurez cognitiva rápidamente.",
      "Evitar la experimentación por parte del estudiante para garantizar que la información sea retenida y aplicada."
    ],
    correct: "B",
    explanation:
      "Desde una perspectiva constructivista, el profesor es un mediador o guía que favorece las condiciones para que el estudiante construya activamente su conocimiento."
  },
  {
    text: "¿Qué elemento didáctico se define como una reproducción física, generalmente más pequeña que el original, que utiliza tres dimensiones para auxiliar en la enseñanza y aprendizaje?",
    options: [
      "El objeto real, que se trae del entorno o sirve para la estimulación de la psicomotricidad del estudiante.",
      "Un medio manipulativo simbólico, como los bloques lógicos o juegos que representan abstracciones.",
      "El modelo o maqueta, que auxilia en la comprensión del lenguaje gráfico y los elementos constructivos.",
      "El material de imagen fija, que utiliza transparencias y diapositivas para mostrar representaciones icónicas."
    ],
    correct: "C",
    explanation:
      "La maqueta o modelo tridimensional reproduce un objeto o sistema a escala, permitiendo observar su estructura y relaciones espaciales para facilitar la comprensión."
  },
  {
    text: "¿Cómo se clasifica un material didáctico como las guías curriculares o didácticas, según el tipo de persona a la que van dirigidas?",
    options: [
      "Materiales orientados al profesor, que sirven como medios de apoyo esenciales a la enseñanza.",
      "Materiales impresos, que se caracterizan por el uso de códigos verbales como sistema predominante.",
      "Recursos para el aprendizaje, cuyo objetivo es ser utilizados directamente por el alumnado.",
      "Materiales elaborados por una estructura centralizada de producción editorial o educativa."
    ],
    correct: "A",
    explanation:
      "Las guías curriculares y didácticas suelen ser materiales dirigidos al docente, orientando la planificación, secuencia y uso de otros recursos en el aula."
  },
  {
    text: "¿Qué tipo de trabajo escrito implica que el estudiante, después de seleccionar un tema, analice y redacte una presentación crítica de la bibliografía ya existente sobre el mismo?",
    options: [
      "Monografía de investigación, que requiere que el autor aporte algo novedoso y poco explorado.",
      "Monografía de compilación, donde se analiza de forma crítica la literatura que existe al respecto.",
      "Monografía de análisis de experiencias, donde se extraen conclusiones de una práctica profesional.",
      "Reseña bibliográfica de carácter informativo, que se centra en describir el contenido de la publicación."
    ],
    correct: "B",
    explanation:
      "En la monografía de compilación se recopila la bibliografía existente sobre un tema y se realiza un análisis crítico de esa información ya publicada."
  },
  {
    text: "En el contexto de la educación virtual, ¿qué aspecto es el que lleva a encontrar errores ortográficos y dificultades en la construcción sintáctica en los mensajes de los estudiantes?",
    options: [
      "El contenido temático, debido a que el estudiante no planifica lo que comunicará sobre el conocimiento.",
      "La relajación ortográfica y gramatical, propia del medio, que dificulta la apropiación del discurso escrito.",
      "La ausencia de un objetivo concreto, lo que produce una interacción monológica que carece de continuidad.",
      "La intención comunicativa, usando un lenguaje indirecto que busca la cortesía positiva y el diálogo."
    ],
    correct: "B",
    explanation:
      "En muchos entornos virtuales se da una relajación de las normas ortográficas y gramaticales, lo que repercute en la calidad del discurso escrito del estudiante."
  },
  {
    text: "Un índice, un fichero de datos o un buscador en Internet se consideran ejemplos de materiales didácticos que cumplen la función de:",
    options: [
      "Materiales de contenido, cuyo fin es ser el soporte de las ideas principales de una unidad didáctica.",
      "Materiales para acceder al contenido, que permiten al estudiante localizar la información siguiendo un proceso.",
      "Materiales impresos, que utilizan códigos verbales como sistema simbólico para presentar información selectivamente.",
      "Materiales de apoyo a la enseñanza, que dependen directamente de la estrategia didáctica del docente para su uso."
    ],
    correct: "B",
    explanation:
      "Estos recursos ayudan a localizar, filtrar o recuperar información, por lo que se consideran materiales para acceder al contenido."
  },
  {
    text: "¿Cuál es el concepto que surge de la combinación de una estructura de nodos y nexos no lineales con el uso simultáneo de texto, imagen y audio para la navegación?",
    options: [
      "El hipertexto, que se distingue por el uso de enlaces electrónicos para unir fragmentos de texto internos o externos.",
      "La hipermedia, que integra una red hipertextual con la capacidad de multimedia para la navegación.",
      "La multimedia, definida por el uso conjunto de diversos medios en la transmisión de la información.",
      "El disco óptico, que sirve como soporte para el almacenamiento de la información digital de cualquier tipo."
    ],
    correct: "B",
    explanation:
      "La hipermedia combina la estructura no lineal del hipertexto con distintos medios (texto, imagen, audio, video), permitiendo recorridos de navegación variados."
  },
  {
    text: "Para asegurar un buen aprendizaje, los materiales didácticos deben ser diseñados tomando en cuenta, principalmente:",
    options: [
      "La capacitación y la experiencia tecnológica del profesor, así como la infraestructura de las aulas de clase.",
      "La adecuada secuenciación de los contenidos y el conjunto de actividades que se proponen al estudiante.",
      "Los objetivos que se buscan lograr, la asignatura y las características físicas y psíquicas del estudiante.",
      "El sistema de codificación simbólica que predomina, ya sean verbales, icónicos, o una combinación de ellos."
    ],
    correct: "C",
    explanation:
      "El punto de partida del diseño de materiales es el perfil del estudiante y los objetivos de aprendizaje en una asignatura concreta; a partir de ahí se decide la forma y secuencia del recurso."
  },
  {
    text: "Un material didáctico clasificado como de autoaprendizaje o autoasistido se caracteriza por:",
    options: [
      "Requerir una constante comunicación con otros agentes educativos, como compañeros o el docente en línea.",
      "Ser la experiencia educativa completa en sí mismo, sin depender de la comunicación con otras personas.",
      "Estar diseñado para ser utilizado por el profesorado en apoyo a la enseñanza y a la planificación curricular.",
      "Utilizar únicamente códigos verbales como sistema de comunicación predominante para fomentar el autoestudio."
    ],
    correct: "B",
    explanation:
      "El material de autoaprendizaje está estructurado para que el estudiante pueda avanzar por sí solo, sin necesidad de interacción directa con otras personas."
  },
  {
    text: "Al utilizar una ayuda didáctica con superficie de escritura, como el pizarrón o el rotafolio, es una indicación crucial a seguir para el docente:",
    options: [
      "Hablar hacia la superficie de escritura, dando la espalda al auditorio para mantener la concentración.",
      "Comenzar la sesión con el pizarrón limpio, borrando cualquier información escrita antes de empezar.",
      "Utilizar colores como el amarillo o el naranja para resaltar los centros de interés y captar mejor la atención.",
      "Priorizar la improvisación del discurso para mantener la clase más ágil y adaptada a la discusión del momento."
    ],
    correct: "B",
    explanation:
      "Es recomendable iniciar la clase con el pizarrón limpio para organizar visualmente la información que se presentará y evitar distracciones."
  },
  {
    text: "Para que los objetivos de aprendizaje sean efectivos, es esencial que sean redactados utilizando:",
    options: [
      "Palabras que midan la progresión de las evaluaciones formativas y la recopilación de resultados al final del ciclo.",
      "Términos que describan el dominio afectivo que se espera que el estudiante adquiera al finalizar el curso.",
      "Verbos de acción observables, como distinguir, explicar o aplicar, que demuestren el logro esperado.",
      "Ideas generales que conecten todas las unidades de aprendizaje dentro del curso, sin ser demasiado específicos."
    ],
    correct: "C",
    explanation:
      "Los objetivos deben expresarse con verbos de acción observables y medibles que indiquen claramente qué se espera que el estudiante sea capaz de hacer."
  },
  {
    text: "Si un estudiante tiene una preferencia clara por el estilo kinestésico de aprendizaje, ¿qué sentido predominante utiliza para asimilar la información en el ambiente educativo?",
    options: [
      "El sentido auditivo, que facilita el aprendizaje por medio de la repetición oral de las lecciones.",
      "El sentido de la vista, el cual relaciona el proceso de aprendizaje directamente con las imágenes.",
      "El sentido del tacto, mediante el cual se aprende de forma directa por medio de las sensaciones.",
      "El sistema de representación visual que permite recordar de manera secuencial y ordenada la información."
    ],
    correct: "C",
    explanation:
      "En el estilo kinestésico predomina el aprendizaje mediante el movimiento, la manipulación y el tacto; se aprende haciendo y sintiendo físicamente."
  },
  {
    text: "¿Cuál es la principal ventaja que ofrecen los medios audiovisuales como el video y la televisión en comparación con la transmisión oral directa o el medio escrito?",
    options: [
      "Permiten una actualización del contenido de forma fácil y económica, utilizando soportes accesibles y portátiles.",
      "Facilitan la comprensión de ámbitos conceptualmente complejos a través de la imagen en movimiento.",
      "Ofrecen retroalimentación inmediata, permitiendo el control absoluto del estudiante sobre la secuencia de información.",
      "Permiten un alto porcentaje de retención de datos inmediatamente después de la exposición visual."
    ],
    correct: "B",
    explanation:
      "Al combinar movimiento, sonido e imagen, los medios audiovisuales simplifican la comprensión de procesos y conceptos abstractos que serían más difíciles de captar solo con texto u oralidad."
  }
];

let currentStudentName = "";
let answers = new Array(questions.length).fill(null);
let teacherUnlocked = false;

let timeLeft = 20 * 60; // 20 minutos en segundos
let timerInterval = null;
let examFinished = false;

document.addEventListener("DOMContentLoaded", () => {
  initApp();
});

function initApp() {
  // Inicializar o leer contador
  let stored = localStorage.getItem(COUNTER_KEY);
  let counter = stored ? parseInt(stored, 10) : NaN;

  if (isNaN(counter)) {
    // Primera vez en el navegador
    counter = 1;
    localStorage.setItem(COUNTER_KEY, String(counter));
  }

  // Renderizado de preguntas
  renderQuestions();

  // Configurar pantallas según el contador
  if (counter === 1) {
    // Primer intento: solo pide contraseña de alumno
    teacherUnlocked = true;
    document.getElementById("teacher-lock-screen").classList.add("hidden");
    document.getElementById("student-access-screen").classList.remove("hidden");
    showScreen("rules-screen");
  } else {
    // Ya se contestó al menos una vez
    teacherUnlocked = false;
    document.getElementById("teacher-lock-screen").classList.remove("hidden");
    document.getElementById("student-access-screen").classList.add("hidden");
    showScreen("rules-screen");
  }

  // Listeners de formularios y botones
  setupGlobalListeners();
}

/* Utilidades de contador */
function getCounter() {
  const stored = localStorage.getItem(COUNTER_KEY);
  const num = stored ? parseInt(stored, 10) : NaN;
  return isNaN(num) ? 1 : num;
}

function setCounter(value) {
  localStorage.setItem(COUNTER_KEY, String(value));
}

function markNewAttempt() {
  let counter = getCounter();
  if (counter < 2) {
    counter = 2;
  } else {
    counter += 1;
  }
  setCounter(counter);
}

/* Gestión de pantallas */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach((section) => {
    section.classList.add("hidden");
    section.classList.remove("active");
  });
  const screen = document.getElementById(id);
  if (screen) {
    screen.classList.remove("hidden");
    screen.classList.add("active");
  }
}

/* Renderizado de preguntas */
function renderQuestions() {
  const container = document.getElementById("questions-container");
  if (!container) return;

  container.innerHTML = "";

  questions.forEach((q, index) => {
    const card = document.createElement("article");
    card.className = "question-card";
    card.dataset.index = String(index);

    const optionsHtml = q.options
      .map((opt, i) => {
        const letter = String.fromCharCode(65 + i); // A, B, C, D
        const inputId = `q${index}_opt${letter}`;
        return `
          <li>
            <label for="${inputId}">
              <input type="radio" name="q${index}" id="${inputId}" value="${letter}" />
              <strong>${letter})</strong> ${opt}
            </label>
          </li>
        `;
      })
      .join("");

    card.innerHTML = `
      <div class="question-title">Pregunta ${index + 1}</div>
      <div class="question-text">${q.text}</div>
      <ul class="options-list">
        ${optionsHtml}
      </ul>
      <div class="question-actions">
        <button type="button" class="secondary-btn check-answer-btn">Revisar respuesta</button>
      </div>
      <div class="feedback" id="feedback-${index}"></div>
    `;

    container.appendChild(card);
  });

  // Asignar manejadores a los botones de cada pregunta
  document.querySelectorAll(".check-answer-btn").forEach((btn) => {
    btn.addEventListener("click", handleCheckAnswer);
  });
}

/* Listeners generales */
function setupGlobalListeners() {
  const studentAccessForm = document.getElementById("student-access-form");
  const teacherLockForm = document.getElementById("teacher-lock-form");
  const nameForm = document.getElementById("name-form");
  const finishExamBtn = document.getElementById("finish-exam-btn");
  const teacherResultForm = document.getElementById("teacher-result-form");

  if (studentAccessForm) {
    studentAccessForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleStudentAccess();
    });
  }

  if (teacherLockForm) {
    teacherLockForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleTeacherLock();
    });
  }

  if (nameForm) {
    nameForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleNameSubmit();
    });
  }

  if (finishExamBtn) {
    finishExamBtn.addEventListener("click", () => {
      finishExam("manual");
    });
  }

  if (teacherResultForm) {
    teacherResultForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleTeacherResultUnlock();
    });
  }
}

/* Acceso alumno */
function handleStudentAccess() {
  const passwordInput = document.getElementById("student-password");
  const errorLabel = document.getElementById("student-access-error");

  if (!teacherUnlocked) {
    errorLabel.textContent =
      "Primero debe desbloquear el examen un docente en esta sesión.";
    return;
  }

  const password = passwordInput.value.trim();
  if (password === "alumno") {
    errorLabel.textContent = "";
    passwordInput.value = "";
    showScreen("name-screen");
  } else {
    errorLabel.textContent = "Contraseña de alumno incorrecta.";
  }
}

/* Bloqueo docente al inicio (contador >= 2) */
function handleTeacherLock() {
  const passwordInput = document.getElementById("teacher-lock-password");
  const errorLabel = document.getElementById("teacher-lock-error");
  const password = passwordInput.value.trim();

  if (password === "examen2025") {
    teacherUnlocked = true;
    errorLabel.textContent = "";
    passwordInput.value = "";
    // Mostrar ahora la pantalla de acceso de alumno
    document.getElementById("teacher-lock-screen").classList.add("hidden");
    document.getElementById("student-access-screen").classList.remove("hidden");
  } else {
    errorLabel.textContent = "Contraseña de docente incorrecta. El examen continúa bloqueado.";
  }
}

/* Nombre del alumno */
function handleNameSubmit() {
  const nameInput = document.getElementById("student-name");
  const errorLabel = document.getElementById("name-error");
  const name = nameInput.value.trim();

  if (!name) {
    errorLabel.textContent = "Por favor, escribe tu nombre completo.";
    return;
  }

  errorLabel.textContent = "";
  currentStudentName = name;
  document.getElementById("student-label").textContent = `Examen de ${currentStudentName}`;
  nameInput.value = "";

  // Marcar nuevo intento y preparar examen
  markNewAttempt();
  resetExamState();
  showScreen("exam-screen");
  document.getElementById("timer").classList.remove("hidden");
  startTimer();
}

/* Resetear estado del examen para un nuevo intento */
function resetExamState() {
  answers = new Array(questions.length).fill(null);
  examFinished = false;
  timeLeft = 20 * 60; // 20 minutos
  updateTimerDisplay();

  // Limpiar clases del timer
  const timerEl = document.getElementById("timer");
  if (timerEl) {
    timerEl.classList.remove("warning", "danger");
  }

  // Reiniciar radios, feedback y botones
  document.querySelectorAll(".question-card").forEach((card) => {
    card.querySelectorAll('input[type="radio"]').forEach((radio) => {
      radio.checked = false;
      radio.disabled = false;
    });
    const feedbackDiv = card.querySelector(".feedback");
    if (feedbackDiv) {
      feedbackDiv.textContent = "";
      feedbackDiv.classList.remove("correct", "incorrect");
    }
    const btn = card.querySelector(".check-answer-btn");
    if (btn) {
      btn.disabled = false;
    }
  });

  const finishBtn = document.getElementById("finish-exam-btn");
  if (finishBtn) {
    finishBtn.disabled = false;
  }

  // Limpiar resultados
  const resultFields = ["result-student-name", "result-score", "result-summary", "result-message"];
  resultFields.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = "";
  });
}

/* Manejo del cronómetro */
function startTimer() {
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timeLeft--;
    updateTimerDisplay();
    handleTimerWarnings();

    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      finishExam("time");
    }
  }, 1000);
}

function updateTimerDisplay() {
  const timerText = document.getElementById("timer-text");
  if (!timerText) return;
  const minutes = Math.floor(Math.max(timeLeft, 0) / 60);
  const seconds = Math.max(timeLeft, 0) % 60;
  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  timerText.textContent = `${mm}:${ss}`;
}

function handleTimerWarnings() {
  const timerEl = document.getElementById("timer");
  if (!timerEl) return;

  if (timeLeft === 5 * 60) {
    // Aviso a los 5 minutos
    timerEl.classList.add("warning");
  }

  if (timeLeft === 60) {
    // Aviso a 1 minuto
    timerEl.classList.remove("warning");
    timerEl.classList.add("danger");
  }
}

/* Manejo de respuesta por pregunta */
function handleCheckAnswer(event) {
  const btn = event.currentTarget;
  const card = btn.closest(".question-card");
  if (!card) return;

  const index = parseInt(card.dataset.index, 10);
  const selected = card.querySelector('input[type="radio"]:checked');
  const feedbackDiv = card.querySelector(".feedback");

  if (!selected) {
    if (feedbackDiv) {
      feedbackDiv.textContent = "Primero selecciona una opción para esta pregunta.";
      feedbackDiv.classList.remove("correct", "incorrect");
    }
    return;
  }

  const chosen = selected.value;
  const isCorrect = chosen === questions[index].correct;
  answers[index] = chosen;

  if (feedbackDiv) {
    feedbackDiv.textContent = (isCorrect ? "Correcto. " : "Incorrecto. ") + questions[index].explanation;
    feedbackDiv.classList.toggle("correct", isCorrect);
    feedbackDiv.classList.toggle("incorrect", !isCorrect);
  }

  // Bloquear cambios en la pregunta una vez respondida
  card.querySelectorAll('input[type="radio"]').forEach((radio) => {
    radio.disabled = true;
  });
  btn.disabled = true;
}

/* Finalizar examen (por tiempo o manual) */
function finishExam(reason) {
  if (examFinished) return;
  examFinished = true;

  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }

  // Evaluar también las preguntas en las que el alumno seleccionó opción pero no pulsó "Revisar"
  document.querySelectorAll(".question-card").forEach((card) => {
    const index = parseInt(card.dataset.index, 10);
    const selected = card.querySelector('input[type="radio"]:checked');
    const feedbackDiv = card.querySelector(".feedback");

    if (answers[index] === null && selected) {
      const chosen = selected.value;
      const isCorrect = chosen === questions[index].correct;
      answers[index] = chosen;

      if (feedbackDiv) {
        feedbackDiv.textContent =
          (isCorrect ? "Correcto. " : "Incorrecto. ") + questions[index].explanation;
        feedbackDiv.classList.toggle("correct", isCorrect);
        feedbackDiv.classList.toggle("incorrect", !isCorrect);
      }
    }

    // Deshabilitar todos los elementos de la pregunta
    card.querySelectorAll('input[type="radio"]').forEach((radio) => {
      radio.disabled = true;
    });
    const btn = card.querySelector(".check-answer-btn");
    if (btn) btn.disabled = true;
  });

  const finishBtn = document.getElementById("finish-exam-btn");
  if (finishBtn) {
    finishBtn.disabled = true;
  }

  // Calcular calificación
  let correctCount = 0;
  answers.forEach((ans, i) => {
    if (ans && ans === questions[i].correct) {
      correctCount++;
    }
  });

  const total = questions.length;
  const score = Math.round((correctCount / total) * 100) / 10; // escala 0–10, un decimal
  const resultStudent = document.getElementById("result-student-name");
  const resultScore = document.getElementById("result-score");
  const resultSummary = document.getElementById("result-summary");
  const resultMessage = document.getElementById("result-message");

  if (resultStudent) {
    resultStudent.textContent = `Alumno(a): ${currentStudentName || "Sin nombre registrado"}`;
  }
  if (resultScore) {
    resultScore.textContent = `Calificación final: ${score.toFixed(1)} / 10`;
  }
  if (resultSummary) {
    resultSummary.textContent = `Aciertos: ${correctCount} de ${total} preguntas.`;
  }

  if (resultMessage) {
    if (score > 7) {
      resultMessage.textContent = `¡Felicidades, ${currentStudentName || "alumno(a)"}! Has obtenido una calificación aprobatoria. Tu desempeño muestra una buena comprensión de la clasificación de materiales didácticos.`;
    } else {
      resultMessage.textContent = `Ánimo, ${currentStudentName || "alumno(a)"}. Esta calificación indica que aún hay áreas por reforzar. Te sugerimos revisar las definiciones y ejemplos de materiales didácticos y sus funciones.`;
    }
  }

  // Ocultar examen y mostrar resultados
  showScreen("result-screen");
}

/* Desbloqueo desde la pantalla de resultados (docente) */
function handleTeacherResultUnlock() {
  const passwordInput = document.getElementById("teacher-result-password");
  const errorLabel = document.getElementById("teacher-result-error");
  const password = passwordInput.value.trim();

  if (password === "examen2025") {
    teacherUnlocked = true;
    errorLabel.textContent = "";
    passwordInput.value = "";

    // Regresar al flujo normal: reglas + acceso de alumno
    document.getElementById("teacher-lock-screen").classList.add("hidden");
    document.getElementById("student-access-screen").classList.remove("hidden");
    showScreen("rules-screen");
  } else {
    errorLabel.textContent = "Contraseña de docente incorrecta. No se habilita un nuevo intento.";
  }
}
