function runQuestionnaire(session, userMessage, preguntas, indexField) {
  const { data } = session;
  const idx = data[indexField] ?? 0;

  if (idx > 0) {
    const preguntaAnterior = preguntas[idx - 1];

    if (preguntaAnterior.validate && !preguntaAnterior.validate(userMessage)) {
      const errorMsg = preguntaAnterior.errorMsg || '⚠️ Esa respuesta no parece válida, intenta de nuevo.';
      return { response: errorMsg + '\n\n' + preguntaAnterior.texto, finished: false };
    }

    data[preguntaAnterior.key] = userMessage;
  }

  if (idx < preguntas.length) {
    data[indexField] = idx + 1;
    return { response: preguntas[idx].texto, finished: false };
  }

  delete data[indexField];
  return { response: null, finished: true };
}

module.exports = { runQuestionnaire };