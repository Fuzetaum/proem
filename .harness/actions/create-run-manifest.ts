const [runFolderPrefix] = process.argv.slice(3);

if (!runFolderPrefix) {
    console.error('Folder name required');
    process.exit(1);
}

const timestamp = Date.now();
const runFolder = `${runFolderPrefix}-${timestamp}`

if (files.exists.runManifest(runFolder)) {
    console.error('Manifest already exists');
    process.exit(2);
}

files.write.runManifest(runFolder, files.read.runManifestTemplate());