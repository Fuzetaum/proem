const [runFolder, stepName] = args.read.scriptArgs(args.parser.RunFolder, args.parser.StepName);

const manifest = files.read.runManifest(runFolder);

manifest.steps = manifest.steps.map(step =>
    (step.name === stepName) ? files.read.step(runFolder, stepName) : step
);

files.write.runManifest(runFolder, manifest);