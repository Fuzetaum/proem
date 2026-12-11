import Adapter from './Adapter.ts';

export class Claude extends Adapter {
    readonly command: AI.Adapter.Command = {
        base: 'claude -p --bare',
        effort: { flag: 'effort', values: ['low', 'medium', 'high', 'xhigh', 'max', 'ultracode'] },
        model: { flag: 'model', values: ['default', 'best', 'fable', 'sonnet', 'opus', 'haiku', 'sonnet[1m]', 'opus[1m]', 'opusplan'] },
        workingDirectoryFlag: 'add-dir',
    };
}

export default Claude;