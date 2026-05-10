const { Product } = require("../DB/mongoConnect")

const list = async (req, res) => {
        let { category, minprice, maxprice, page = 1, limit = 10 } = req.query
        const query = {}
        if (category) {
            query.category = category
        }
        if (minprice || maxprice) {
            query.price = { $gte: minprice || 0, $lte: maxprice || Infinity }
        }
        const skip = (page - 1) * limit
    
       const product = await Product.find(query).limit(Number(limit)).skip(skip)
    res.status(200).json({
        success: true,
        count: product
         })
}
const CreateUser = async (req, res) => {
    const { name, price, description, category } = req.body
    const product = await Product.create({
            name: name,
            price: price,
            description: description,
            category: category 
        })
        res.status(200).json({
            success: true,
            message: product
        })
    
}
const ReadUser = async (req, res) => {
    const userID = req.params.id
    const product = await Product.findById(userID) 

            res.status(200).json({
                success: true,
                message: product
            })
}

const update = async (req, res) => {
        const { name, price, description, category } = req.body
        const product = await Product.findByIdAndUpdate(req.params.id, {
            name: name,
            price: price,
            description: description,
            category: category
        }, { new: true })
        res.status(200).json({
            success: true,
            message: product
        })
    }
const del = async (req, res) => {
        const product = await Product.findByIdAndDelete(req.params.id)
        res.status(200).json({
            success: true,
            message: product
        })
}
module.exports = { list, CreateUser, ReadUser, update, del }