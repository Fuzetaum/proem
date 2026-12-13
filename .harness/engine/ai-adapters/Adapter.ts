import { execSync } from 'child_process';

export abstract class Adapter implements AI.Adapter.Description {
    abstract command: AI.Adapter.Command;

    getCommand(effort: string, model: string, workingDirectories: string[]) {
        return {
            vendorBinary: this.command.base,
            args: [
                ...this.getEffort(effort),
                ...this.getModel(model),
                ...this.getWorkingDirectories(workingDirectories),
            ],
        } as AI.RunnableCommand;
    };

    protected getEffort(value: string) {
        const { effort } = this.command;
        const flag = effort?.flag.trim();

        if (!flag?.length) return [];
        if (!effort?.values.includes(value)) return [];

        return [`--${flag}`, `${value}`];
    };

    protected getModel(value: string) {
        const { model } = this.command;
        const flag = model?.flag.trim();

        if (!flag?.length) return [];
        if (!model?.values.includes(value)) return [];

        return [`--${flag}`, `${value}`];
    };

    protected getModels(command: string) {
        return execSync(command, { encoding: 'utf-8', stdio: ['ignore','pipe','ignore'] });
    }

    protected getWorkingDirectories(paths: string[]) {
        const trimmedFlag = this.command.workingDirectoryFlag.trim();
        if (trimmedFlag.length === 0) return [];

        const trimmedPaths = paths.map(path => path.trim()).filter(path => path.length !== 0).map(path => `"${path}"`);
        if (trimmedPaths.length === 0) return [];

        return [`--${trimmedFlag}`, ...trimmedPaths];
    };
}

export default Adapter;