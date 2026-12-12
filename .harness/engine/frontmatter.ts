import yaml from 'yaml';

export default {
    read: (prompt: string): AI.Prompt.Frontmatter => yaml.parse(prompt.split('---')[1].trim()) as AI.Prompt.Frontmatter,

    strip: (prompt: string): string => prompt.split('---')[2].trim(),
};