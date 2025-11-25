import express, { Application } from "express";
import bodyParser from "body-parser";
import userRoutes from "./routes/user.route";

const app: Application = express();
const PORT = 3000;

app.use(bodyParser.json());

// route registration
app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
