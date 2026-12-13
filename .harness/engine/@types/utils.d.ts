import type { default as ArgsType } from '../utils/args';
import type { default as ErrorTypes } from '../utils/errors';
import type { default as FilesType } from '../utils/files';
import type { default as PathsType } from '../utils/paths';

declare global {
    var args: typeof ArgsType;
    var files: typeof FilesType;
    var paths: typeof PathsType;

    var GenericHarnessError: typeof ErrorTypes.GenericHarnessError;
    var InvalidStdinModeError: typeof ErrorTypes.InvalidStdinModeError;
    var InvalidArgError: typeof ErrorTypes.InvalidArgError;
    var MissingCompatibleAdapterConfigurationError: typeof ErrorTypes.MissingCompatibleAdapterConfigurationError;
    var RunParameterOverwriteError: typeof ErrorTypes.RunParameterOverwriteError;
}

export {};