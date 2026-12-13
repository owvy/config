// expect-eslint: no-template-curly-in-string
export const message = (name: string): string => 'Hello ${name}' + name;
