import { globSync } from 'fs';
import path from 'path';

const PATH_FOLDER_HARNESS = (() => {
    let currentDir = path.parse(path.resolve(process.argv[1]));
    while (currentDir.name !== '.harness') currentDir = path.parse(currentDir.dir);
    return path.format(currentDir);
})();

export default {
    action: (name: string) => {
        const matches = globSync(`**/${name}.ts`, { cwd: PATH_FOLDER_HARNESS, exclude: ['utils'] });
        return matches.length === 1 ? path.resolve(PATH_FOLDER_HARNESS, matches[0]) : undefined;
    },

    harness_folder: PATH_FOLDER_HARNESS,

    runs_folder: path.resolve(PATH_FOLDER_HARNESS, '..', '.runs'),
};