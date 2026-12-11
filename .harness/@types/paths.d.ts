import type { default as PathsType } from '../utils/paths.ts';

declare global {
    var paths: typeof PathsType;
}

export {};