import args from './engine/utils/args';
import errors from './engine/utils/errors';
import files from './engine/utils/files';
import paths from './engine/utils/paths';

globalThis.args = args;
globalThis.files = files;
globalThis.paths = paths;

globalThis.GenericHarnessError = errors.GenericHarnessError;
globalThis.InvalidArgError = errors.InvalidArgError;
globalThis.InvalidStdinModeError = errors.InvalidStdinModeError;
globalThis.MissingCompatibleAdapterConfigurationError = errors.MissingCompatibleAdapterConfigurationError;
globalThis.RunParameterOverwriteError = errors.RunParameterOverwriteError;

const [action] = process.argv.slice(2);

const actionFullPath = paths.action(action);
if (!actionFullPath) {
    console.error(`Unsupported action "${action}"`);
    process.exit(999);
}

await import(actionFullPath);