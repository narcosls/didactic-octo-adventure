const fs = require('fs');
const path = require('path');
const { contextBridge, shell } = require('electron');

console.log("✅ preload.js loaded!");

contextBridge.exposeInMainWorld('movieAPI', {
    loadMovies: () => {
        const folderPath = path.join(__dirname, 'movies');
        console.log("📂 Looking for movies in:", folderPath);

        if (!fs.existsSync(folderPath)) return [];

        return fs.readdirSync(folderPath)
            .filter(file => file.endsWith('.json'))
            .map(file => {
                const data = fs.readFileSync(path.join(folderPath, file), 'utf8');
                const json = JSON.parse(data);
                return {
                    name: json.name || file.replace('.json', ''),
                    duration: json.duration || 5400,
                    background: json.background || "",
                    link: json.link || "",
                    rules: json.rules || [],
                    periodicRules: json.periodicRules || []
                };
            });
    },
    openExternal: (url) => shell.openExternal(url)
});
