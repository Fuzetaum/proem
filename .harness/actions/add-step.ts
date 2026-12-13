const [runFolder, stepName] = args.read.scriptArgs(args.parser.RunFolder, String);

if (!stepName || stepName.trim() === '') throw new InvalidArgError(`Step name is required`);
if (files.exists.step(runFolder, stepName)) throw new InvalidArgError(`Step already exists`);

const manifest = files.read.runManifest(runFolder);

manifest.steps.push({
    ...files.read.stepTemplate(),
    name: stepName,
});

files.write.runManifest(runFolder, manifest);

// TODO Add creation of new step folder and manifest