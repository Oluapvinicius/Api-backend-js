//1 passo - importar o express
const express = require('express')

//2 Passo - criar um router
const router = express.Router()
const userController = require('../controller/userController')

//3 Passo - Criar as rotas dos usuarios 
router.get('/list', userController.getAllUsers)


module.exports = router;