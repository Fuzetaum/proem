import path from 'path';

const [sourceFile, rawRunFolder] = args.read.scriptArgs(String, args.parser.Optional.String);

const sourceFilePath = (() => {
    const extension = path.extname(sourceFile);
    if (extension === '.md') return sourceFile;
    if (extension === '') return sourceFile.concat('.md');
    throw new InvalidArgError(`Invalid source file extension "${extension}"`);
})();

const REPLACEMENT_TOKEN_TYPES = {
    parameter: { type: 'inline' },
    role: { type: 'inline' },
    rule: { type: 'prompt' },
} as const;

let content = files.read.file(sourceFilePath);
const tokens = content.match(/\{\{[^}]*:[^}]*\}\}/g);

let parameters: Record<string, string> = {};
if (tokens?.some(token => token.includes("parameter"))) {
    if (rawRunFolder === undefined) throw new InvalidArgError(`Source file "${sourceFile}" has parameter-type tokens, but no run folder was provided`);
    const runFolder = args.parser.RunFolder(rawRunFolder);
    parameters = files.read.runManifest(runFolder).parameters;
}

tokens?.forEach(token => {
    const [tokenType, tokenName] = token.replace('{{', '').replace('}}', '').split(':');
    if (!Object.keys(REPLACEMENT_TOKEN_TYPES).includes(tokenType)) {
        console.error(`Unsupported replacement token type "${tokenType}"`);
        process.exit(5);
    }

    switch (tokenType) {
        case "parameter":
            const parameter = parameters[tokenName];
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