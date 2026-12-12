const [runFolder, name, value] = process.argv.slice(3);

if (!runFolder) {
    console.error('Folder name required');
    process.exit(1);
}
if (!name || !value) {
    console.error('Property and value required');
    process.exit(2);
}

if (!files.exists.runManifest(runFolder)) {
    console.error('Manifest do not exist');
    process.exit(3);
}

const content = files.read.runManifest(runFolder);

if (content.parameters[name]) {
    console.error('Parameters are read-only');
    process.exit(4);
}

content.parameters[name] = value;

files.write.runManifest(runFolder, content);