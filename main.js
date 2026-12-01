import express from "express";
import { Env } from "./src/config/env.config.js";
import connectDb from "./src/config/db.connect.js";
import productRoutes from "./src/routes/product.routes.js";
import categoryRoutes from "./src/routes/category.routes.js";
import userRoutes from "./src/routes/user.routes.js";
import stockRoutes from "./src/routes/stock.routes.js";

const app = express();

app.use(express.json());


app.use("/product", productRoutes);
app.use("/category", categoryRoutes);
app.use("/user", userRoutes);
app.use("/stock", stockRoutes);

async function startServer() {
    await connectDb();
    app.listen(Env.port, (err) => {
        if (err) {
            console.log(err);
            return;
        }
        console.log(`Server running on port ${Env.port}`);
    })
}

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to SajiloStock API"
    });
});

startServer();