const Transaction = require("../models/transactionModel")

const getTransactions = async (req, res) => {
    const transactions = await Transaction.find()

    if (!transactions) {
        res.status(404).json({
            msg: "Transaction Not Found!"
        })
    }


    res.status(200).json(transactions)

}


const createTransaction = async (req, res) => {

    const { amount, transaction, isIncome } = req.body

    if (!amount || !transaction || !isIncome) {
        res.status(400).json({
            msg: "Please Fill All Details"
        })
    }


    const newTransaction = await Transaction.create({
        transaction, amount, isIncome
    })


    if (!newTransaction) {
        res.status(400).json({
            msg: "Transaction  Cannot Be Created!"
        })
    }

    res.status(201).json(newTransaction)

}

const getTransaction = async (req, res) => {

    const transaction = await Transaction.findById(req.params.id)

    if (!transaction) {
        res.status(404).json({
            msg: "Transaction Not Found!"
        })
    }

    res.status(200).json(transaction)

}


const updateTransaction = async (req, res) => {
    const updatedTransaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!updatedTransaction) {
        res.status(404).json({
            msg: "Transaction Not Updated!"
        })
    }

    res.status(200).json(updatedTransaction)

}

const removeTransaction = async (req, res) => {
    await Transaction.findByIdAndDelete(req.params.id)
    res.status(200).json({
        id: req.params.id,
        msg: "Transaction Deleted!"
    })
}


module.exports = { getTransactions, getTransaction, createTransaction, updateTransaction, removeTransaction }