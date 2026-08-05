function calcularValores(valorCompra, clientePremium){
    if(typeof valorCompra !== "number" || valorCompra <= 0){
        throw new Error("Valor de compra inválido");
    }

    let frete = 0;

    if(valorCompra >= 500){
        frete = 0;
    }else if(valorCompra >= 200 && valorCompra < 500){
        frete = 15;
    }else if(valorCompra < 200){
        frete = 30;
    }

    if(clientePremium){
        frete = 0;
    }

    const valorFinal = valorCompra + frete;
    return Number(valorFinal.toFixed(2));
}

module.exports = {calcularValores}