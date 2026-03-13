const express = require("express")
const app = express.Router()
app.use(express.json())
const Service = require("../service/service")
const service = new Service()

app.get("/funcionarios", (req,res) => {
    let Elencofuncionarios = service.lerlista()
    res.json(Elencofuncionarios)
})

app.post("/funcionarios", (req, res) => {
  try{
    const corpo = req.body
    const respostaService = service.inserirFuncionario(corpo)
    res.status(201).json({resposta: respostaService})
  } catch(erro) {
    res.status(400).json({erro: erro.message})
  }
})
app.put("/funcionarios/:id", (req,res) =>{try{
    let id = req.params.id
    let corpo = req.body
    const respostaService = service.editarFuncionario(id, corpo)
    res.status(200).json({msg: respostaService})
      } catch(erro) {
    res.status(400).json({erro: erro.message})
  }
})
app.delete("/funcionarios/:id", (req,res) => {try{
    let id = req.params.id
    const respostaService = service.deletarFuncionario(id)
    res.status(200).json({msg: respostaService})
    } catch(erro) {
    res.status(400).json({erro: erro.message})
    
  }
})
module.exports = app