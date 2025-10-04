const { mongoose } = require("mongoose");

const transactionSchema = new mongoose.Schema({

    transaction: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    isIncome: {
        type: Boolean,
        required: true,
        default: true
    }


}, {
    timestamps: true
})


module.exports = mongoose.model('Transaction', transactionSchema)