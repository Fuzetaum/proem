import { existsSync, readdirSync } from 'fs';
import path from 'path';

const PATH_FOLDER_HARNESS = (() => {
    let currentDir = path.parse(path.resolve(process.argv[1]));
    while (currentDir.name !== '.harness') currentDir = path.parse(currentDir.dir);
    return path.format(currentDir);
})();

export default {
    action: (name: string) => {
        return existsSync(path.resolve(PATH_FOLDER_HARNESS, 'actions', `${name}.ts`)) ?
            path.resolve(PATH_FOLDER_HARNESS, 'actions', `${name}.ts`) : undefined;
    },

    actions: (): string[] => readdirSync(path.resolve(PATH_FOLDER_HARNESS, 'actions'), { withFileTypes: true })
        .filter(file => file.isFile() && path.extname(file.name) === '.ts')
        .map(file => path.parse(file.name).name),

    harness_folder: PATH_FOLDER_HARNESS,

    runs_folder: path.resolve(PATH_FOLDER_HARNESS, '..', '.runs'),
};