const [runFolder, stepName] = process.argv.slice(3);

if (!runFolder) {
    console.error('Folder name required');
    process.exit(1);
}
if (!stepName) {
    console.error('Step name required');
    process.exit(2);
}
if (files.exists.step(runFolder, stepName)) {
    console.error('Step already exists');
    process.exit(3);
}

const manifest = files.read.runManifest(runFolder);

manifest.steps.push({
    ...files.read.stepTemplate(),
    name: stepName,
});

files.write.runManifest(runFolder, manifest);