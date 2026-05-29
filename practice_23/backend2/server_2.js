const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.get("/", (req, res) => {
    res.json({
        message: "Response from SECOND backend server",
        port: PORT
    });
});
app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server №2 started on port ${PORT}`);
});