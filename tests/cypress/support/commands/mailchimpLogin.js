/**
 * Log out of Mailchimp account
 */
Cypress.Commands.add('mailchimpLogout', () => {
	// Logout if already connected.
	cy.get('body').then(($body) => {
		if ($body.find('input[value="Log out"]').length > 0) {
			cy.get('input[value="Log out"]').click();
		}
	});
});

/**
 * Connect the plugin to the Mailchimp account
 *
 * Mailchimp emails a code during the OAuth login, so the tests cannot complete it.
 * Instead, this command saves the test account's API key as the plugin's access
 * token. The Mailchimp API accepts an API key as a Bearer token, so the plugin
 * works the same as after an OAuth login.
 */
Cypress.Commands.add('mailchimpLogin', () => {
	cy.visit('/wp-admin/admin.php?page=mailchimp_sf_options');

	// Logout if already connected.
	cy.mailchimpLogout();
	cy.get('#mailchimp_sf_oauth_connect').should('exist');

	// The shell reads the credentials from the environment, so Cypress never prints them.
	const php = [
		"\\$result = ( new Mailchimp_Admin() )->verify_and_save_oauth_token( '$MC_TOKEN', '$MC_SERVER' );",
		'if ( is_wp_error( \\$result ) ) { WP_CLI::error( \\$result->get_error_message() ); }',
	].join(' ');
	const token = Cypress.env('MAILCHIMP_API_KEY');

	cy.exec(`npm --silent run env run tests-cli -- wp eval "${php}"`, {
		env: { MC_TOKEN: token, MC_SERVER: Cypress.env('MAILCHIMP_API_SERVER_PREFIX') },
		failOnNonZeroExit: false,
		log: false,
		timeout: 60000,
	}).then(({ exitCode, stdout, stderr }) => {
		if (exitCode !== 0) {
			// wp-env prints the full command, so remove the token from its output.
			const output = `${stdout}\n${stderr}`.split(token).join('[hidden]');
			throw new Error(`Could not connect the plugin to Mailchimp.\n${output}`);
		}
	});

	cy.visit('/wp-admin/admin.php?page=mailchimp_sf_options');
	cy.get('.user-profile-name').should('be.visible');
});

/**
 * Adds a wrapper over the mailchimpLogin command to check if
 * a user is already logged in.
 *
 * This is to increase testing speed
 *
 * The name is a mouth full, but is named as such to be explicit
 */
Cypress.Commands.add('mailchimpLoginIfNotAlreadyLoggedIn', () => {
	cy.visit('/wp-admin/admin.php?page=mailchimp_sf_options');
	// Log into Mailchimp account if we need to.
	cy.get('body').then(($body) => {
		const hasLogout = $body.find('input[value="Log out"]').length > 0;
		if (!hasLogout) {
			cy.mailchimpLogin();
			cy.get('.user-profile-name').should('be.visible');
		} else {
			cy.log('Already logged into Mailchimp account');
		}
	});
});
