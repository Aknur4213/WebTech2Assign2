const express = require("express");
const profileRoutes = require("./routes/profileRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/profiles", profileRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});