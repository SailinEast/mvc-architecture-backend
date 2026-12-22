import express from 'express';
import {log} from "./middleware/logger.js";
import router from "./routes/profileRoutes.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(log);
app.use(express.json());

app.use("/api/profiles", router);

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
})

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ error: "Invalid JSON syntax" })
    }
    console.error(err);
    return res.status(500).json({ error: "Internal Server Error" });
})

app.listen(port, () => {
    console.log(`Server started on port ${port}`);
})