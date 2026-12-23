const express = require("express");
const profileRoutes = require("./routes/profileRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/profiles", profileRoutes);

// Handle unknown routes
app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.status = 404;
    next(error);
});

// Centralized error-handling middleware
app.use((error, req, res, next) => {
    if (res.headersSent) {
        return next(error);
    }

    const status = error.status || 500;

    const message = status >= 500
        ? "Internal Server Error"
        : error.message;

    res.status(status).json({
        status: status,
        error: message
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});