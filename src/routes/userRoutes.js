//1 passo - importar o express
const express = require('express')

//2 Passo - criar um router
const router = express.Router()
const userController = require('../controller/userController')

//3 Passo - Criar as rotas dos usuarios 
router.get('/list', userController.getAllUsers)

//Criando a rota que ira obter os dados do usuario por id
//localhost:8000/api/user/
router.get('/:id', userController.getUserById)


//Criando uma rota ira criar um novo usuario
router.post('/', userController.createUser)

//Criando uma rota de deletar o usuario
router.delete('/:id', userController.deleteUser)

router.put('/', userController.updateUser)

module.exports = router;