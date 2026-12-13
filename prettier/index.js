/** @type {import('prettier').Config} */
const config = {
	useTabs: true,
	singleQuote: true,
	printWidth: 120,
	quoteProps: 'as-needed',
	overrides: [{ files: ['*.json', '*.md', '*.yml', '*.yaml'], options: { useTabs: false, tabWidth: 2 } }],
};

export default config;
