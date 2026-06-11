import express from "express";
import serverless from "serverless-http";

const app = express();

app.use(express.json());

// demo endpoint
app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        service: "demo-microservice",
        time: Date.now()
    });
});

app.post("/users/login", (req, res) => {
    res.json({
        message: "Login success (demo service)",
        body: req.body
    });
});

export default serverless(app);