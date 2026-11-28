import files from './utils/files.ts';
globalThis.files = files;

const [action] = process.argv.slice(2);

const actionFullPath = files.read.actionPath(action);
if (!actionFullPath) {
    console.error(`Unsupported action "${action}"`);
    process.exit(999);
}

await import(actionFullPath);