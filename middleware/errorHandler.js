
const errorHandler = async (err, req, res, next) => {
    const status_code = err.statusCode || 500
    res.status(status_code).json({
        success: false,
        message: err.message || "internal server error"
    })
    next()
}
module.exports = errorHandler