export function perguntasAleatorias() {
  const lista = [
    { pergunta: "IA pode ajudar no aprendizado de matemática?", resposta: "sim" },
    { pergunta: "Devemos usar IA para colar nas provas?", resposta: "não" },
    { pergunta: "IA pode gerar conteúdos educativos?", resposta: "sim" },
    { pergunta: "IA substitui totalmente professores?", resposta: "não" }
  ];

  // Embaralhar a lista usando aleatoriedade
  return lista.sort(() => Math.random() - 0.5);
}

export function checar(perguntaObj, respostaUsuario) {
  // Usa replace para normalizar acentos e maiúsculas
  const resp = respostaUsuario.toLowerCase().replace(/[áàãâ]/g, 'a').replace(/[éèê]/g, 'e');
  const correta = perguntaObj.resposta.toLowerCase();
  return resp === correta;
}

export function atualizarPontuacao(pontuacao) {
  document.getElementById('pontuacao').innerText = "Pontuação: " + pontuacao;
}
