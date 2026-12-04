const form = document.querySelector("#formulario");
const aviso = document.querySelector("#aviso");
// Declarando uma constante para receber a lista dos estudantes cadastrados
const lista = document.querySelector("#lista-estudantes");

// Criando uma Array para receber os objetos com os dados dos estudantes cadastrados
const listaEstudantes = [];

const total = document.querySelector("#total-estudantes");
const totalAprovados = document.querySelector("#total-aprovados");
const totalReprovados = document.querySelector("#total-reprovados");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const nome = document.querySelector("#nome").value.trim();
  const idade = document.querySelector("#idade").value.trim();
  const notaUm = document.querySelector("#notaUm").value;
  const notaDois = document.querySelector("#notaDois").value;
  const turma = document.getElementById("turma").value;

  aviso.textContent = "";
  aviso.classList.add("aviso");

  // Validação dos requisitos
  if (nome === "") {
    aviso.textContent = "Digite seu nome completo";
    document.querySelector("#nome").focus();
    return;
  }

  if (idade === "") {
    aviso.textContent = "Selecione uma idade acima de 10 anos";
    document.querySelector("#idade").focus();
    return;
  }

  if (turma === "") {
    aviso.textContent = "Selecione uma turma antes de enviar.";
    document.getElementById("turma").focus();
    return;
  }

  if (notaUm === "") {
    aviso.textContent = "Selecione a primeira nota";
    document.querySelector("#notaUm").focus();
    return;
  }

  if (notaDois === "") {
    aviso.textContent = "Selecione a segunda nota";
    document.querySelector("#notaDois").focus();
    return;
  }
  // Se o nome for repetido0 e é da mesma turma registrada, a função é chamada
  if (verificarNomeDuplicado(nome, turma)) {
    aviso.textContent =
      "O estudante '" + nome + "' já está cadastrado nesta turma!";
    document.querySelector("#nome").focus();
    return; // Bloqueia o cadastro aqui
  }

  //Cáculo da Média do aluno
  const media = (Number(notaUm) + Number(notaDois)) / 2;
  let situacao = "";

  if (media >= 7) {
    situacao = "Aprovado";
  } else {
    situacao = "Reprovado";
  }

  // Criando um objeto com todos os atributos de um estudante
  const novoEstudante = {
    nome: nome,
    idade: idade,
    turma: turma,
    notaUm: notaUm,
    notaDois: notaDois,
    media: media.toFixed(1), // Formata para uma casa decimal
    situacao: situacao,
  };

  //Adiciona o objeto de estudante na Array
  listaEstudantes.push(novoEstudante);

  // Chama a função para desenhar a lista na tela e atualizar os totais
  atualizarTela();

  // Limpa o formulário
  form.reset();
});

// Função separada para atualizar a listagem e os contadores do resumo
function atualizarTela() {
  lista.innerHTML = ""; // Limpa a lista antes de desenhar novamente

  // Se a lista estiver vazia
  if (listaEstudantes.length === 0) {
    const linhaVazia = document.createElement("tr");
    linhaVazia.innerHTML =
      '<td colspan="8" class="lista-vazia">Nenhum estudante cadastrado ainda</td>';

    lista.appendChild(linhaVazia); // Adiciona na tabela
  }

  let totalAprov = 0;
  let totalReprov = 0;

  for (let i = 0; i < listaEstudantes.length; i++) {
    const aluno = listaEstudantes[i];

    // Conta o total de aprovados e reprovados
    if (aluno.situacao === "Aprovado") {
      totalAprov++;
    } else {
      totalReprov++;
    }
    // Cria a linha da tabela
    const tr = document.createElement("tr");

    // Cria as colunas para cada dado do aluno
    const tdNome = document.createElement("td");
    tdNome.textContent = aluno.nome;

    const tdIdade = document.createElement("td");
    tdIdade.textContent = aluno.idade;

    const tdTurma = document.createElement("td");
    tdTurma.textContent = aluno.turma;

    const tdNotaUm = document.createElement("td");
    tdNotaUm.textContent = aluno.notaUm;

    const tdNotaDois = document.createElement("td");
    tdNotaDois.textContent = aluno.notaDois;

    const tdMedia = document.createElement("td");
    tdMedia.textContent = aluno.media;

    const tdSituacao = document.createElement("td");
    const spanSituacao = document.createElement("span");
    spanSituacao.textContent = aluno.situacao;

    // Pega as classes criadas no "style" dentro do html para estilizar
    if (aluno.situacao === "Aprovado") {
      spanSituacao.classList.add("texto-aprovado");
    } else {
      spanSituacao.classList.add("texto-reprovado");
    }
    tdSituacao.appendChild(spanSituacao); // Coloca o span dentro da célula de situação

    const tdAcoes = document.createElement("td");
    // Criando botão de excluir
    const excluir = document.createElement("button");
    excluir.textContent = "Excluir";
    excluir.classList.add("botao-excluir");
    // Caso hovuer um evento de "click", a linha de dados da tabela será deletada
    excluir.addEventListener("click", () => {
      listaEstudantes.splice(i, 1); // 'i' é o índice da array e '1' é a quantidade de itens que queremos remover da array.
      atualizarTela();
    });
    tdAcoes.appendChild(excluir); // Coloca o botão dentro da célula de ações

    tr.appendChild(tdNome);
    tr.appendChild(tdIdade);
    tr.appendChild(tdTurma);
    tr.appendChild(tdNotaUm);
    tr.appendChild(tdNotaDois);
    tr.appendChild(tdMedia);
    tr.appendChild(tdSituacao);
    tr.appendChild(tdAcoes);

    // Adiciona a linha pronta no corpo da tabela
    lista.appendChild(tr);
  }

  total.textContent = listaEstudantes.length;
  totalAprovados.textContent = totalAprov;
  totalReprovados.textContent = totalReprov;
}

// Função para verificar se o nome já foi registrado, e se é da mesma turma do nome já registrado
function verificarNomeDuplicado(nome, turma) {
  const nomeFormatado = nome.trim().toLowerCase();

  for (let i = 0; i < listaEstudantes.length; i++) {
    const aluno = listaEstudantes[i];

    if (aluno.nome.trim().toLowerCase() === nomeFormatado && aluno.turma === turma) {
      return true;
    }
  }

  return false;
}
