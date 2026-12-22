const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function validate(req, res, next) {
    const { name, email, title, biography, skills } = req.body ?? {};

    if (typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({ error: "Please enter a valid name" });
    }

    if (typeof email !== "string" || email.trim() === "" || !emailRegex.test(email.trim())) {
        return res.status(400).json({ error: "Please enter a valid email" });
    }

    if (typeof title !== "string" || title.trim() === "") {
        return res.status(400).json({ error: "Please enter a valid title" });
    }

    if (typeof biography !== "string" || biography.trim() === "") {
        return res.status(400).json({ error: "Please enter a valid biography" });
    }

    if (typeof skills !== "undefined"
        && (!Array.isArray(skills)
            || !skills.every(i => typeof i === "string" && i.trim() !== "")))
    {
        return res.status(400).json({ error: "Please enter a valid skills" });
    }

    next();
}