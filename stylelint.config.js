const config = {
	extends: ['@10up/stylelint-config'],
	overrides: [
		{
			files: ['**/*.scss'],
			extends: ['@10up/stylelint-config/scss'],
		},
	],
};

module.exports = config;
