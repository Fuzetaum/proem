import type Adapter from './Adapter.ts';
import Antigravity from './Antigravity.ts';
import Claude from './Claude.ts';
import Cursor from './Cursor.ts';

export default {
    get antigravity(): Antigravity { return new Antigravity(); },
    get claude(): Claude { return new Claude(); },
    get cursor(): Cursor { return new Cursor(); },
} satisfies Record<AI.Vendor, Adapter>;