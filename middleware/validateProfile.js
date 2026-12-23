function badRequest(message) {
    const error = new Error(message);
    error.status = 400;
    return error;
}

function validateProfile(req, res, next) {
    const data = req.body;

    if (!data || typeof data !== "object" || Array.isArray(data)) {
        return next(badRequest("A JSON object is required"));
    }

    const requiredFields = ["name", "email", "title", "biography"];

    for (const field of requiredFields) {
        if (typeof data[field] !== "string" || data[field].trim() === "") {
            return next(badRequest(`${field} must be a non-empty string`));
        }
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(data.email)) {
        return next(badRequest("Invalid email address"));
    }

    if (data.skills !== undefined) {
        if (!Array.isArray(data.skills) ||
            data.skills.some(skill =>
                typeof skill !== "string" || skill.trim() === ""
            )) {
            return next(badRequest("Skills must be an array of non-empty strings"));
        }
    }

    next();
}

module.exports = validateProfile;