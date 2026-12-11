import Adapter from './Adapter.ts';

export class Antigravity extends Adapter {
    readonly command: AI.Adapter.Command = {
        base: 'agy -p',
        effort: { flag: '', values: ['low', 'medium', 'high', 'xhigh'] },
        model: { flag: 'model', values: ['gemini-4-hydrogen', 'gemini-4-carbon', 'gemini-4-neon', 'gemini-4-argon', 'gemini-pro-orchestrator', 'gemini-pro-orchestrator-neon'] },
        workingDirectoryFlag: '',
    };

    override getCommand(effort: string, model: string, workingDirectories: string[]) {
        return [
            this.command.base,
            this.getCombinedModel(model, effort),
            this.getWorkingDirectories(workingDirectories),
        ].filter(entry => entry.trim().length > 4).join(' ');
    };

    private getCombinedModel(modelParam: string, effortParam: string) {
        const { effort, model } = this.command;
        if (model.flag.trim().length === 0) return '';
        if (!model.values.includes(modelParam)) return '';

        if (!effort.values.includes(effortParam)) return '';

        const trimmedFlag = model.flag.trim();

        return `--${trimmedFlag} ${modelParam}-${effortParam}`;
    }
}

export default Antigravity;