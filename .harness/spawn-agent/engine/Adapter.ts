export abstract class Adapter implements AI.Adapter.Description {
    abstract command: AI.Adapter.Command;

    getCommand(effort: string, model: string, workingDirectories: string[]) {
        return [
            this.command.base,
            this.getEffort(effort),
            this.getModel(model),
            this.getWorkingDirectories(workingDirectories),
        ].filter(entry => entry.trim().length > 4).join(' ');
    };

    protected getEffort(value: string) {
        const { effort } = this.command;
        const flag = effort.flag.trim();

        if (flag.length === 0) return '';
        if (!effort.values.includes(value)) return '';

        return `--${flag} ${value}`;
    };

    protected getModel(value: string) {
        const { model } = this.command;
        const flag = model.flag.trim();

        if (flag.length === 0) return '';
        if (!model.values.includes(value)) return '';

        return `--${flag} ${value}`;
    };

    protected getWorkingDirectories(paths: string[]) {
        const trimmedFlag = this.command.workingDirectoryFlag.trim();
        if (trimmedFlag.length === 0) return '';

        const trimmedPaths = paths.map(path => path.trim()).filter(path => path.length !== 0);
        if (trimmedPaths.length === 0) return '';

        return [`--${trimmedFlag}`, ...trimmedPaths].join(' ');
    };
}

export default Adapter;