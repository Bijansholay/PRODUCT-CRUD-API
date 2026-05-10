require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const productRoutes = require('./routes/productRoutes')

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api', productRoutes)
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});