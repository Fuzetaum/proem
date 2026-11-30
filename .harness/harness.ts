import files from './utils/files.ts';
import paths from './utils/paths.ts';

globalThis.files = files;
globalThis.paths = paths;

const [action] = process.argv.slice(2);

const actionFullPath = paths.action(action);
if (!actionFullPath) {
    console.error(`Unsupported action "${action}"`);
    process.exit(999);
}

await import(actionFullPath);