import type Adapter from './Adapter';
import Antigravity from './Antigravity';
import Claude from './Claude';
import GrokBuild from './GrokBuild';

export default {
    get antigravity(): Antigravity { return new Antigravity(); },
    get claude(): Claude { return new Claude(); },
    get grokBuild(): GrokBuild { return new GrokBuild(); },
} satisfies Record<AI.Vendor, Adapter>;