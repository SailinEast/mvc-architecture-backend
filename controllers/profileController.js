import profileManager from "../models/profileModel.js";

function parseId(rawId) {
    const id = Number(rawId);
    if (Number.isInteger(id) && id > 0) {
        return id;
    }
    return null;
}

function ok(fn) {
    return (req, res, next) => {
        try {
            fn(req, res, next);
        } catch (err) {
            next(err);
        }
    }
}

export const getAll = ok((req, res) => {
    return res.status(200).json({ profiles: profileManager.getAll() });
});

export const getProfile = ok((req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: "Invalid profile ID" });
    }

    const profile = profileManager.getProfile(id);
    if (profile === null) {
        return res.status(404).json({ error: "Profile not found" });
    }

    return res.status(200).json({ profile: profile });
});

export const createProfile = ok((req, res) => {
    const created = profileManager.createProfile(req.body);
    return res.status(201).json({ message: "Profile created", profile: created });
});

export const updateProfile = ok((req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: "Invalid profile ID" });
    }

    const updated = profileManager.updateProfile(id, req.body);
    if (updated === null) {
        return res.status(404).json({ error: "Profile not found" })
    }

    return res.status(200).json({ message: "Profile updated", profile: updated });
});

export const deleteProfile = ok((req, res) => {
    const id = parseId(req.params.id);
    if (id === null) {
        return res.status(400).json({ error: "Invalid profile ID" });
    }

    const deleted = profileManager.deleteProfile(id);
    if (deleted === null) {
        return res.status(404).json({ error: "Profile not found" });
    }

    return res.status(200).json({ message: "Profile deleted", profile: deleted });
});