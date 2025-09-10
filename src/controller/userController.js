//1 Passo - importar userModel
const userModel = require('../model/userModel')

//Função do controller que lista os usuários
const getAllUsers = (req,res) => {
    //Chamando a função findAll dp model
    const users = userModel.findAll();
    //Devolver uma resposta para o cliente
    res.status(200).json(users)
}

//Função do controller que obtem um usuario por ID
const getUserById = (req, res) =>{


    //Pegando 
    const id = parseInt(req.params.id)

    //Chamar o metodo findById do userModel
    const user = userModel.findById(id)

    if(user){
        //responder com status code 200 (sucesso)
        //e devolver os dados do usuario em formato jso
        res.status(200).json(user)

    }else{
        res.status(404).json({mensagem: 'Usuario não encontrado!'})
    }

}
const createUser = (res, req)=> {
    const{name, email} = req.body
    if(!name || !email){
        return res.status(400).json({mensagem: 'Nome e email são obrigatorio'})
    }else{
        const newUser = userModel.create({name,email})
        res.status(201).json(newUser)
    }
}

const deleteUser = (req,res) => {
     
    const id = parseInt(req.params.id)

    const deleteUser = userModel.deleteUser(id)

    if(deleteUser){
        res.status(200).json(deleteUser)
    }else{
        res.status(400).json ({mensagem: 'Informe o id do usuário corretamente'})
    }
}

const updateUser = (req,res)=> {

    const {id,name,email} = req.body

    if(!id){
        return res.status(400).json({mensagem: 'O id do usuario é obrigatorio'})
    }else{
        const dataUser = userModel.updateUser({id,name,email})
        res.status(200).json(dataUser)
    }
}

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    deleteUser,
    updateUser
}