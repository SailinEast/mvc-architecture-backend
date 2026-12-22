class Profile {
    constructor(id, name, email, title, biography, skills = []) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.title = title;
        this.biography = biography;
        this.skills = Object.freeze([...skills]);
        Object.freeze(this);
    }
}

class ProfileManager {
    #profiles = [
        new Profile(1, "John", "john@domain.com", "Expert", "Cool", ["Drink a bottle of water under a second", "Juggler"]),
        new Profile(2, "Jane", "jane@domain.com", "Expert", "Hot", ["Charizzma", "Talk to animals"])
    ];
    #nextId = 3;

    getAll() {
        return [...this.#profiles];
    }

    getProfile(id) {
        return this.#profiles.find(p => p.id === id) ?? null;
    }

    createProfile({ name, email, title, biography, skills }) {
        const p = new Profile(this.#nextId++, name, email, title, biography, skills);
        this.#profiles.push(p);
        return p;
    }

    updateProfile(id, { name, email, title, biography, skills }) {
        const index = this.#profiles.findIndex(p => p.id === id)
        if (index === -1) {
            return null;
        }
        this.#profiles[index] = new Profile(id, name, email, title, biography, skills);
        return this.#profiles[index];
    }

    deleteProfile(id) {
        const index = this.#profiles.findIndex(p => p.id === id);
        if (index === -1) {
            return null;
        }
        let profile = this.#profiles[index];
        this.#profiles.splice(index, 1);
        return profile;
    }
}

export default new ProfileManager();