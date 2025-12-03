const express = require('express')
const cors = require('cors')
const app = express()
const productRoutes = require("./Routes/products.routes");
const port = 3000

app.use(cors())
app.use(express.json())
app.use("/api/products", productRoutes);

app.get('/', (req, res) => {
    res.send('Hello World!')
})



app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})
