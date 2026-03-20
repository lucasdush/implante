const dados = [
  { id:1, titulo: "Curso de Programação", categoria: "Cursos", data: "25/03", local: "Online", descricao: "Aprenda HTML, CSS e JS.", instituicao: "EduConecta" },
  { id:2, titulo: "Evento Tech", categoria: "Eventos", data: "30/03", local: "Salvador", descricao: "Evento com palestras de tecnologia.", instituicao: "Tech Academy" },
  { id:3, titulo: "Vaga Estágio", categoria: "Vagas", data: "20/03", local: "Remoto", descricao: "Estágio em desenvolvimento web.", instituicao: "Startup XYZ" },
  { id:4, titulo: "Workshop Design", categoria: "Workshops", data: "28/03", local: "Salvador", descricao: "Aprenda fundamentos de UI/UX.", instituicao: "Design School" }
];

let filtro = "Todos";
let salvos = [];
let visualizados = 0;
let inscritos = 0;

// ============================
// Cursos.html – mostrar feed
// ============================
function mostrar() {
  const feed = document.getElementById("feed");
  if(!feed) return;

  const lista = filtro === "Todos" ? dados : dados.filter(item => item.categoria === filtro);

  feed.innerHTML = lista.map(item => `
    <div class="card">
      <b>${item.categoria}</b>
      <h3>${item.titulo}</h3>
      <p>${item.data} - ${item.local}</p>
      <a href="detalhes.html"><button onclick="visualizar()">Ver Detalhes</button></a>
    </div>
  `).join("");
}

function filtrar(cat) {
  filtro = cat;
  mostrar();
}

// ============================
// Detalhes.html – Inscrever/Salvar
// ============================
function inscrever() {
  inscritos++;
  alert("Inscrição realizada com sucesso!");
  atualizarContadores();
}

function salvar() {
  salvos.push(document.getElementById("tituloOportunidade").innerText);
  alert("Oportunidade salva!");
  atualizarContadores();
}

function visualizar() {
  visualizados++;
  atualizarContadores();
}

function atualizarContadores() {
  const contVisualizados = document.getElementById("contadorVisualizados");
  const contInscritos = document.getElementById("contadorInscritos");
  if(contVisualizados) contVisualizados.innerText = visualizados;
  if(contInscritos) contInscritos.innerText = inscritos;

  const listaSalvos = document.getElementById("salvos");
  if(listaSalvos) {
    listaSalvos.innerHTML = salvos.map(item => `
      <div class="card">
        <h4>${item}</h4>
        <a href="detalhes.html"><button>Ver Detalhes</button></a>
      </div>
    `).join("");
  }
}

function editarPerfil() {
  alert("Funcionalidade de editar perfil ainda não implementada.");
}

// Inicializar feed e contadores
mostrar();
atualizarContadores();