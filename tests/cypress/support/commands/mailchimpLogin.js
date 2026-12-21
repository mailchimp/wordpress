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
 * Log into Mailchimp account
 *
 * Not sure we should put this much logic into one command, but we need
 * the Mailchimp login functionality to test settings.test.js independently
 */
Cypress.Commands.add('mailchimpLogin', (user = null, pass = null) => {
	const username = user ?? Cypress.env('MAILCHIMP_USERNAME');
	const password = pass ?? Cypress.env('MAILCHIMP_PASSWORD');

	cy.visit('/wp-admin/admin.php?page=mailchimp_sf_options');

	// Logout if already connected.
	cy.mailchimpLogout();

	// Check Mailchimp login screen for OAuth login.
	cy.get('#mailchimp_sf_oauth_connect').should('exist');

	// Enable popup capture.
	cy.capturePopup();

	cy.get('#mailchimp_sf_oauth_connect').click();

	// Wait for the Mailchimp login page. Each step below waits for the
	// element of the next page, because Mailchimp's response time varies.
	cy.popupGet('input#username');

	// Accept cookie consent popup window (if present)
	cy.popup().then(($popup) => {
		const acceptButtonSelector = '#onetrust-accept-btn-handler';

		// Check if the accept button is visible and click it
		if (
			$popup.find(acceptButtonSelector).length > 0 &&
			$popup.find(acceptButtonSelector).is(':visible')
		) {
			$popup.find(acceptButtonSelector).click();
		} else {
			cy.log('Cookie consent popup not found or not visible.');
		}
	});

	cy.popupGet('input#username').clear().type(username, { force: true });
	cy.popupGet('button[type="submit"]').click({ force: true });
	cy.popupGet('input#password').clear().type(password, { force: true });
	cy.popupGet('button[type="submit"]').click({ force: true });

	// DEV NOTE: This is where 2FA would appear. You must test with an account that does not enable 2FA.

	cy.popupGet('input#submitButton').click({ force: true });

	// The plugin saves the token after the popup closes, then reloads the settings page.
	cy.popupClosed();
	cy.get('.user-profile-name', { timeout: 60000 }).should('be.visible');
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
