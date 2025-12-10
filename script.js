const dadosEL = document.getElementById("dados")
const ladosEl = document.getElementById("lados")
const rolarBtn = document.getElementById("rolar")
const total = document.getElementById("totaldosdados")
const quantidadePorDado = document.getElementById("quantidadepordado")

function rolardados() {
    const qtd = parseInt(dadosEL.value)
    const lados = parseInt(ladosEl.value)
    const resultados = []
    let soma = 0

    for (let i = 0; i < qtd; i++) {
        const resultado = Math.floor(Math.random() * lados) + 1
        resultados.push(resultado)
        soma += resultado
    }

    quantidadePorDado.textContent = resultados.map((v, i) => `dado ${i + 1} : ${v}`).join('; ')
    total.textContent = String(soma)
}

rolarBtn.addEventListener("click", rolardados)

