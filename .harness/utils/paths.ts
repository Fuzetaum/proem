import path from 'path';

export const PATH_FOLDER_HARNESS = (() => {
    let currentDir = path.parse(path.resolve(process.argv[1]));
    while (currentDir.name !== '.harness') currentDir = path.parse(currentDir.dir);
    return path.format(currentDir);
})();

export const PATH_FOLDER_RUNS = path.resolve(PATH_FOLDER_HARNESS, '..', '.runs');