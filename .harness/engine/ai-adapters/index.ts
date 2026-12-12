import type Adapter from './Adapter';
import Antigravity from './Antigravity';
import Claude from './Claude';
import Cursor from './Cursor';

export default {
    get antigravity(): Antigravity { return new Antigravity(); },
    get claude(): Claude { return new Claude(); },
    get cursor(): Cursor { return new Cursor(); },
} satisfies Record<AI.Vendor, Adapter>;