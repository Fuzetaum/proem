const [runFolder, stepName] = process.argv.slice(3);

if (!runFolder) {
    console.error('Folder name required');
    process.exit(1);
}
if (!stepName) {
    console.error('Step name required');
    process.exit(2);
}
if (!files.exists.step(runFolder, stepName)) {
    console.error('Step does not exist');
    process.exit(3);
}

const manifest = files.read.runManifest(runFolder);

manifest.steps = manifest.steps.map(step =>
    (step.name === stepName) ? files.read.step(runFolder, stepName) : step
);

files.write.runManifest(runFolder, manifest);