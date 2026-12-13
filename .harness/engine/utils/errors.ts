abstract class ErrorBase extends Error {
    protected abstract readonly code: number;

    constructor(message?: string, options?: ErrorOptions) {
        super(message, options);
        this.name = new.target.name;
    }

    getCode = () => this.code;
}

export class RunParameterOverwriteError extends ErrorBase { protected readonly code = 995; }
export class MissingCompatibleAdapterConfigurationError extends ErrorBase { protected readonly code = 996; }
export class InvalidStdinModeError extends ErrorBase { protected readonly code = 997; }
export class InvalidArgError extends ErrorBase { protected readonly code = 998; }
export class GenericHarnessError extends ErrorBase { protected readonly code = 999; }

export default {
    GenericHarnessError,
    InvalidArgError,
    InvalidStdinModeError,
    MissingCompatibleAdapterConfigurationError,
    RunParameterOverwriteError,
};