const profiles = [
    {
        id: 1,
        name: "Aknur Kulbay",
        email: "aknur@example.com",
        title: "Software Engineer",
        biography: "Studying in Astana IT university",
        skills: ["Java", "JavaScript", "Python", "C++", "GO"]
    }
];

let nextId = 2;

function getAll() {
    return profiles;
}

function getById(id) {
    return profiles.find(profile => profile.id === id);
}

function create(data) {
    const profile = {
        id: nextId++,
        name: data.name,
        email: data.email,
        title: data.title,
        biography: data.biography,
        skills: data.skills ?? []
    };

    profiles.push(profile);
    return profile;
}

function update(id, data) {
    const profile = getById(id);

    if (!profile) {
        return null;
    }

    profile.name = data.name;
    profile.email = data.email;
    profile.title = data.title;
    profile.biography = data.biography;
    profile.skills = data.skills ?? profile.skills;

    return profile;
}

function remove(id) {
    const index = profiles.findIndex(profile => profile.id === id);

    if (index === -1) {
        return null;
    }

    return profiles.splice(index, 1)[0];
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};