const [runFolder, name, value] = args.read.scriptArgs(args.parser.RunFolder, String, String);

const manifest = files.read.runManifest(runFolder);

if (manifest.parameters[name]) throw new RunParameterOverwriteError(`Parameter "${name}" is already declared for run "${runFolder}"`);

manifest.parameters[name] = value;

files.write.runManifest(runFolder, manifest);