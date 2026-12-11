import type { default as FilesType } from '../utils/files.ts';

declare global {
    var files: typeof FilesType;
}

export {};