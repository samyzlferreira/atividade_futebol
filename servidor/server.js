const express = require("express")
const futebol = require("../futebol.json")

const listarTimes = (req, res) => {
    calcularPontos()
    res.send(futebol)
}

const novoTime = (req, res) => {
    if(req.body){
        res.send("Time identificado, em análise")
        futebol.push(req.body)
    }else{
        res.send("Erro ao identificar Time")
    }   
}

const calcularPontos = () => {
    futebol.forEach(p=>{
        p.pontos = (p.vitorias * 3) + p.empates
    })
}

const app = express()
app.use(express.urlencoded({extended:true}))
const porta = 3000

app.post("/", novoTime)
app.get("/", listarTimes)

app.listen(porta, () => { 
    console.log( `Time: http://127.0.0.1:5500/time/`)
    console.log(`Servidor: http://127.0.0.1:${porta}`)
})