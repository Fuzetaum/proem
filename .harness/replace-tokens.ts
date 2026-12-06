const [sourceFile, runFolder] = process.argv.slice(3);

if (!sourceFile) {
    console.error('Source file required');
    process.exit(1);
}

const sourceFilePath = (() => {
    const typeSlice = sourceFile.slice(-6);
    if (typeSlice.endsWith('.md')) return sourceFile;
    if (typeSlice.includes('.')) {
        console.error(`Unsupported resource file extension "'.'.concat(typeSlice.split('')[1])"`);
        process.exit(2);
    }
    return sourceFile.concat('.md');
})();

const REPLACEMENT_TOKEN_TYPES = {
    parameter: { type: 'inline' },
    role: { type: 'inline' },
    rule: { type: 'prompt' },
} as const;

let content = files.read.file(sourceFilePath);
const tokens = content.match(/\{\{[^}]*:[^}]*\}\}/g);

if (tokens?.some(token => token.includes("parameter"))) {
    if (!runFolder) {
        console.error("Run folder required");
        process.exit(3);
    }
    if (!files.exists.runManifest(runFolder)) {
        console.error("Run manifest missing");
        process.exit(4);
    }
}

tokens?.forEach(token => {
    const [tokenType, tokenName] = token.replace('{{', '').replace('}}', '').split(':');
    if (!Object.keys(REPLACEMENT_TOKEN_TYPES).includes(tokenType)) {
        console.error(`Unsupported replacement token type "${tokenType}"`);
        process.exit(5);
    }

    switch (tokenType) {
        case "parameter":
            const parameter = files.read.runManifest(runFolder).parameters[tokenName];
            if (!parameter) {
                console.error(`Parameter "${tokenName}" missing`);
                process.exit(6);
            }
            content = content.replace(token, parameter);
            break;
        case "role":
        case "rule":
            content = content.replace(token, files.read.file(`${tokenType}s/${tokenName}.md`));
            break;
    }
});

console.log(content);