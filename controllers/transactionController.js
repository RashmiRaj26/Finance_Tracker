const transactionModel = require("../models/transactionModel");

const getAllTransaction=async(req,res)=>{
    try{
        const transactions=await transactionModel.find({userid:req.body.userid})
        res.status(200).json(transactions)
    }catch(error){
        console.log(error);
        res.status(500).json(error);

    }
}
const addTransaction=async (req,res)=>{
    try{
        const newTransaction=new transactionModel(req.body)
        await newTransaction.save()
        res.status(201).send('transaction created')
    }catch(error){
        console.log(error);
        res.status(500).json(error);

    }
}
const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.body;
        await transactionModel.findByIdAndDelete(id);
        res.status(200).send('transaction deleted');
    } catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
};

module.exports = { getAllTransaction, addTransaction, deleteTransaction };