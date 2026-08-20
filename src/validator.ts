function validarChamado(titulo: string): boolean {
  if (!titulo || titulo.trim() === "") {
    throw new Error("O titulo do chamado não pode ser vazio.");
  }

  const tituloFormatado = titulo.trim();

  if (tituloFormatado.length < 5) {
    throw new Error("O titulo deve possuir no mínimo 5 caracteres.");
  }

  if (tituloFormatado.length >= 100) {
    throw new Error("O titulo deve possuir no máximo 100 caracteres.");
  }

  return true;
}

export default validarChamado;