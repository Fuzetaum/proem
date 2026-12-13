const [runFolderPrefix] = args.read.scriptArgs(String);

const timestamp = Date.now();
const runFolder = `${runFolderPrefix}-${timestamp}`

if (files.exists.runManifest(runFolder)) throw new InvalidArgError(`Run folder "${runFolder}" already exists`);

files.write.runManifest(runFolder, files.read.runManifestTemplate());