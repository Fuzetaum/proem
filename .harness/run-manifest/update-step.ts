import files from '../utils/files.ts';

const [runFolder, stepName] = process.argv.slice(3);

if (!runFolder) {
    console.error('Folder name required');
    process.exit(1);
}
if (!stepName) {
    console.error('Step name required');
    process.exit(2);
}

const manifest = files.read.runManifest(runFolder);

const stepIndex = manifest.steps.findIndex(step => step.name === stepName);
if (stepIndex === -1) {
    const content = files.read.stepTemplate();
    content.name = stepName;
    manifest.steps.push(content);
}
else { manifest.steps[stepIndex] = files.read.step(runFolder, stepName); }

files.write.runManifest(runFolder, manifest);