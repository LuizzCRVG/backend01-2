let bd= require("../repository/bd.json")

class Service {

lerlista(){
    return bd
}

inserirFuncionario(obj){
    const {funcao,cpf} = obj
    const funcionario = {id: bd.length + 1, funcao, cpf}

    if(funcao == " " || cpf == " ") {
      throw new Error(`Preencha todos os campos.`)
    }
    bd.push(funcionario)
    return "Funcionário inserido com sucesso!"
}
editarFuncionario(id, obj) {
    let objetoFuncionario = bd.find(u => u.id == id)

    if(!objetoFuncionario) {
      throw new Error(`Funcionário com o id ${id} não encontrado.`)
    }
    objetoFuncionario.cpf = obj.cpf
    objetoFuncionario.funcao = obj.funcao
    return "Funcionário editado com sucesso!"
}
deletarFuncionario(id) {
    let objetoFuncionario = bd.find((u) => u.id == id)

    if(!objetoFuncionario) {
      throw new Error(`Funcionário com o id ${id} não encontrado`)
    }

    bd = bd.filter(u => u.id != id);
    return "Funcionário excluído"
}
}

module.exports = Service
