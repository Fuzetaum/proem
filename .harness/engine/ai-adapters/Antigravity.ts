import Adapter from './Adapter';

export class Antigravity extends Adapter {
    readonly command: AI.Adapter.Command = {
        base: 'agy',
        effort: { flag: '', values: [] },
        model: { flag: 'model', values: [] },
        workingDirectoryFlag: '',
    };

    constructor() {
        super();
        const models = this.getModels('agy models').split(/\t|\n/)
            .filter(model => model.includes('-'));
        this.command.model!.values = models;
    }

    override getCommand(effort: string, model: string, workingDirectories: string[]) {
        return {
            vendorBinary: this.command.base,
            args: [
                ...this.getCombinedModel(model, effort),
                ...this.getWorkingDirectories(workingDirectories),
                '-p',
            ],
        } as AI.RunnableCommand;
    };

    private getCombinedModel(model: string, effort: string) {
        const fullName = `${model}-${effort}`;

        if (!this.command.model!.values.includes(fullName)) return [];
        if (effort.trim() === '') return [];

        return [`--${this.command.model!.flag}`, `${fullName}`];
    }
}

export default Antigravity;