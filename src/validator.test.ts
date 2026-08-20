// src/validator.test.ts
// O compilador de TypeScript resolverá o módulo JavaScript de forma transparente
import validarChamado from "./validator";

describe("Suite de Testes - Validador de Chamados (Service Desk)", () => {
  test("Deve validar com sucesso um chamado com título preenchido", () => {
    const resultado = validarChamado("Erro de conexão com o banco MySQL");
    expect(resultado).toBe(true);
  });

  test("Deve lançar erro se o título do chamado for vazio", () => {
    expect(() => {
      validarChamado("");
    }).toThrow("O titulo do chamado não pode ser vazio.");
  });

  test("Deve lançar erro se o título for composto apenas por espaços em branco", () => {
    expect(() => {
      validarChamado("   ");
    }).toThrow("O titulo do chamado não pode ser vazio.");
  });

  test("Deve lançar erro se o título possuir menos de 5 caracteres", () => {
    expect(() => {
      validarChamado("Test");
    }).toThrow("O titulo deve possuir no mínimo 5 caracteres.");
  });

  test("Deve lançar erro se o título possuir mais de 100 caracteres", () => {
    const tituloLongo = "a".repeat(101);
    expect(() => {
      validarChamado(tituloLongo);
    }).toThrow("O titulo deve possuir no máximo 100 caracteres.");
  });
});