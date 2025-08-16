const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: true  // ✅ needed for fs in preload.js
        }
    });

    win.loadFile('index.html');

    // Suppress Autofill.enable spam
    win.webContents.on('console-message', (event, level, message) => {
        if (message.includes('Autofill.enable')) return;
        console.log(message);
    });

    win.webContents.on('devtools-opened', () => {
        const filterScript = `
            const origError = console.error;
            console.error = (...args) => {
                if (args[0] && args[0].toString().includes('Autofill.enable')) return;
                origError.apply(console, args);
            };
        `;
        win.webContents.executeJavaScript(filterScript);
    });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
