const ideaForm = document.querySelector("#ideaForm");
const ideaInput = document.querySelector("#ideaInput");
const formNote = document.querySelector("#formNote");
const emptyState = document.querySelector("#emptyState");
const loadingState = document.querySelector("#loadingState");
const resultsPanel = document.querySelector("#resultsPanel");
const resultsTitle = document.querySelector("#resultsTitle");
const requirementsGrid = document.querySelector("#requirementsGrid");
const submitButton = ideaForm.querySelector("button");

const sections = [
  {
    title: "Requisitos Funcionais",
    accent: "#22d3ee",
    icon: "check",
    items: [
      "Permitir que clientes solicitem agendamentos informando serviço, data, horário e barbeiro.",
      "Permitir que a barbearia confirme, remarque ou cancele horários pelo painel administrativo.",
      "Enviar uma confirmação visual do agendamento para o cliente após o cadastro.",
      "Exibir a agenda diária com horários livres, ocupados e cancelados."
    ]
  },
  {
    title: "Requisitos Não Funcionais",
    accent: "#ff5f6d",
    icon: "shield",
    items: [
      "A interface deve funcionar bem em celulares, tablets e computadores.",
      "O tempo de resposta para consultar horários disponíveis deve ser inferior a três segundos.",
      "Os dados dos clientes devem ser protegidos contra acesso não autorizado.",
      "O sistema deve manter boa legibilidade mesmo em ambientes com pouca iluminação."
    ]
  },
  {
    title: "Regras de Negócio",
    accent: "#c6ff4a",
    icon: "rules",
    items: [
      "Um horário só pode receber um cliente por barbeiro.",
      "Cancelamentos devem ser feitos com pelo menos duas horas de antecedência.",
      "Serviços com duração maior bloqueiam mais de um intervalo na agenda.",
      "Clientes com três faltas registradas devem agendar apenas mediante confirmação manual."
    ]
  },
  {
    title: "Atores",
    accent: "#ffd166",
    icon: "users",
    items: [
      "Cliente: consulta horários e solicita agendamentos.",
      "Barbeiro: acompanha a própria agenda e atualiza atendimentos.",
      "Administrador: gerencia serviços, profissionais, horários e cancelamentos.",
      "Sistema: valida disponibilidade e registra o histórico de agendamentos."
    ]
  },
  {
    title: "Casos de Uso",
    accent: "#d946ef",
    icon: "flow",
    items: [
      "Agendar corte: cliente escolhe serviço, barbeiro, data e horário disponível.",
      "Remarcar atendimento: administrador altera data ou horário sem perder o histórico.",
      "Cadastrar serviço: administrador define nome, duração e preço do serviço.",
      "Consultar agenda: barbeiro visualiza os atendimentos previstos para o dia."
    ]
  },
  {
    title: "Sugestão de Telas",
    accent: "#38f8a6",
    icon: "layout",
    items: [
      "Tela inicial com chamada para agendamento rápido.",
      "Tela de escolha de serviço, profissional, data e horário.",
      "Painel administrativo com calendário e filtros por barbeiro.",
      "Tela de confirmação com resumo do agendamento e opção de remarcar."
    ]
  }
];

const icons = {
  check: `<path d="M20 6 9 17l-5-5"></path>`,
  shield: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"></path><path d="m9 12 2 2 4-5"></path>`,
  rules: `<path d="M8 6h13"></path><path d="M8 12h13"></path><path d="M8 18h13"></path><path d="M3 6h.01"></path><path d="M3 12h.01"></path><path d="M3 18h.01"></path>`,
  users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>`,
  flow: `<path d="M6 3v12"></path><path d="M18 9v12"></path><path d="M6 15a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"></path><path d="M18 3a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"></path><path d="M9 18h5a4 4 0 0 0 4-4V9"></path>`,
  layout: `<rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M3 9h18"></path><path d="M9 21V9"></path>`
};

function renderSections() {
  requirementsGrid.innerHTML = sections
    .map(
      (section) => `
        <article class="requirement-card" style="--accent: ${section.accent}">
          <div class="card-title">
            <span class="card-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">${icons[section.icon]}</svg>
            </span>
            <h3>${section.title}</h3>
          </div>
          <ul>
            ${section.items.map((item) => `<li>${item}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function normalizeIdea(value) {
  const trimmed = value.trim();
  return trimmed || "Um sistema de agendamento para uma barbearia";
}

function setLoading(isLoading) {
  submitButton.disabled = isLoading;
  ideaInput.disabled = isLoading;
  loadingState.hidden = !isLoading;
  emptyState.hidden = true;
  resultsPanel.hidden = true;
}

ideaForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const idea = normalizeIdea(ideaInput.value);
  formNote.classList.remove("is-error");
  formNote.textContent = "Analisando a ideia e organizando os artefatos iniciais.";
  setLoading(true);

  window.setTimeout(() => {
    renderSections();
    resultsTitle.textContent = idea;
    loadingState.hidden = true;
    resultsPanel.hidden = false;
    submitButton.disabled = false;
    ideaInput.disabled = false;
    formNote.textContent = "Resultado simulado gerado para o cenário de barbearia.";
    resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 2000);
});
