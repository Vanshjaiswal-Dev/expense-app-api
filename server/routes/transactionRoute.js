const express = require('express')
const { getTransactions, createTransaction, updateTransaction, getTransaction, removeTransaction } = require('../controllers/transactionController')

const router = express.Router()


router.get("/", getTransactions)
router.post("/", createTransaction)
router.get("/:id", getTransaction)
router.put("/:id", updateTransaction)
router.delete("/:id", removeTransaction)


module.exports = router