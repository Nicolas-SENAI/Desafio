const {
    calcularValores
} = require("./calcularFrete");

describe("Testes de erros da função calcularValores", () => {

    test("Deve apresentar erro de compra inválida", () => {
        expect(() => calcularValores("oi").toThrow("Valor de compra inválido"))
    })

    test("Deve apresentar erro de compra inválida", () => {
        expect(() => calcularValores(0).toThrow("Valor de compra inválido"))
    })

    test("Deve apresentar erro de compra inválida", () => {
        expect(() => calcularValores(-10).toThrow("Valor de compra inválido"))
    })

});

describe("Testes de valores da função calcularValores", () => {

    test("Deve retornar 0 de frete para compras acima de 500, sem ser Premium", () => {
        const resultado = calcularValores(634.50, false)
        expect(resultado).toBe(634.50)
    })

    test("Deve retornar 0 de frete para compras acima de 500, sendo Premium", () => {
        const resultado = calcularValores(634.50, true)
        expect(resultado).toBe(634.50)
    })

    test("Deve retornar 15 de frete para compras abaixo de 500 e acima de 200, sem ser Premium", () => {
        const resultado = calcularValores(297.85, false)
        expect(resultado).toBe(312.85)
    })

    test("Deve retornar 15 de frete para compras abaixo de 500 e acima de 200, sendo Premium", () => {
        const resultado = calcularValores(297.85, true)
        expect(resultado).toBe(297.85)
    })

    test("Deve retornar 30 de frete para compras abaixo de 200, sem ser Premium", () => {
        const resultado = calcularValores(105.05, false)
        expect(resultado).toBe(135.05)
    })

    test("Deve retornar 30 de frete para compras abaixo de 200, sendo Premium", () => {
        const resultado = calcularValores(105.05, true)
        expect(resultado).toBe(105.05)
    })

})