const {
    calcularValores
} = require("./calcularFrete");

describe("Testes de erros da função calcularValores", () => {

test("Deve apresentar erro de compra inválida quando o valor não é um número", () => {
        expect(() => calcularValores("oi")).toThrow("Valor de compra inválido")
    })

    test("Deve apresentar erro de compra inválida quando o valor é zero", () => {
        expect(() => calcularValores(0)).toThrow("Valor de compra inválido")
    })

    test("Deve apresentar erro de compra inválida quando o valor é negativo", () => {
        expect(() => calcularValores(-10)).toThrow("Valor de compra inválido")
    })

});

describe("Testes de valores da função calcularValores", () => {

test("Deve retornar total 634.50 (frete 0) para compra acima de 500, sem ser Premium", () => {
        const resultado = calcularValores(634.50, false)
        expect(resultado).toBe(634.50)
    })

    test("Deve retornar total 634.50 (frete 0) para compra acima de 500, sendo Premium", () => {
        const resultado = calcularValores(634.50, true)
        expect(resultado).toBe(634.50)
    })

    test("Deve retornar total 312.85 (frete 15) para compra entre 200 e 500, sem ser Premium", () => {
        const resultado = calcularValores(297.85, false)
        expect(resultado).toBe(312.85)
    })

    test("Deve retornar total 297.85 (frete 0) para compra entre 200 e 500, sendo Premium", () => {
        const resultado = calcularValores(297.85, true)
        expect(resultado).toBe(297.85)
    })

    test("Deve retornar total 135.05 (frete 30) para compra abaixo de 200, sem ser Premium", () => {
        const resultado = calcularValores(105.05, false)
        expect(resultado).toBe(135.05)
    })

    test("Deve retornar total 105.05 (frete 0) para compra abaixo de 200, sendo Premium", () => {
        const resultado = calcularValores(105.05, true)
        expect(resultado).toBe(105.05)
    })

})

describe("Desafio Extra: Testes de valores da função calcularValores", () => {

    test("Deve retornar total 229.99 (frete 30) para compra abaixo de 200, sem ser Premium", () => {
        const resultado = calcularValores(199.99, false)
        expect(resultado).toBe(229.99)
    })

    test("Deve retornar total 199.99 (frete 0) para compra abaixo de 200, sendo Premium", () => {
        const resultado = calcularValores(199.99, true)
        expect(resultado).toBe(199.99)
    })

    test("Deve retornar total 215 (frete 15) para compra de exatamente 200, sem ser Premium", () => {
        const resultado = calcularValores(200, false)
        expect(resultado).toBe(215)
    })

    test("Deve retornar total 200 (frete 0) para compra de exatamente 200, sendo Premium", () => {
        const resultado = calcularValores(200, true)
        expect(resultado).toBe(200)
    })

    test("Deve retornar total 500 (frete 0) para compra de exatamente 500, sem ser Premium", () => {
        const resultado = calcularValores(500, false)
        expect(resultado).toBe(500)
    })

    test("Deve retornar total 500 (frete 0) para compra de exatamente 500, sendo Premium", () => {
        const resultado = calcularValores(500, true)
        expect(resultado).toBe(500)
    })

    test("Deve retornar total 500.01 (frete 0) para compra acima de 500, sem ser Premium", () => {
        const resultado = calcularValores(500.01, false)
        expect(resultado).toBe(500.01)
    })

    test("Deve retornar total 500.01 (frete 0) para compra acima de 500, sendo Premium", () => {
        const resultado = calcularValores(500.01, true)
        expect(resultado).toBe(500.01)
    })
    
})