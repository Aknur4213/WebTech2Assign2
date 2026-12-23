const Profile = require("../models/profileModel");

function createError(status, message) {
    const error = new Error(message);
    error.status = status;
    return error;
}

function readId(req) {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
        throw createError(400, "Invalid profile ID");
    }

    return id;
}

function getAllProfiles(req, res) {
    const profiles = Profile.getAll();
    res.status(200).json(profiles);
}

function getProfileById(req, res) {
    const id = readId(req);
    const profile = Profile.getById(id);

    if (!profile) {
        throw createError(404, "Profile not found");
    }

    res.status(200).json(profile);
}

function createProfile(req, res) {
    const profile = Profile.create(req.body);
    res.status(201).json(profile);
}

function updateProfile(req, res) {
    const id = readId(req);
    const profile = Profile.update(id, req.body);

    if (!profile) {
        throw createError(404, "Profile not found");
    }

    res.status(200).json(profile);
}

function deleteProfile(req, res) {
    const id = readId(req);
    const profile = Profile.remove(id);

    if (!profile) {
        throw createError(404, "Profile not found");
    }

    res.status(200).json({
        message: "Profile deleted successfully",
        profile: profile
    });
}

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};