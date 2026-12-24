/* eslint-disable no-undef */
describe('Admin can connect to "Mailchimp" Account', () => {
	before(() => {
		cy.login();
	});

	// The test stops at the login page, because Mailchimp then asks for an email code.
	it('Can open the "Mailchimp" login page from the connect button.', () => {
		cy.visit('/wp-admin/admin.php?page=mailchimp_sf_options');
		cy.mailchimpLogout();

		cy.capturePopup();
		cy.get('#mailchimp_sf_oauth_connect').click();
		cy.popupGet('input#username').should('exist');
		cy.closePopup();
	});

	it('Shows the connected account and its audiences.', () => {
		cy.mailchimpLogin();

		// Logout exists
		cy.get('.user-profile-name').should('be.visible');
		cy.get('input[value="Log out"]').should('exist');

		// Mailchimp lists exists and has at least one audience
		cy.get('#mc_list_id').should('exist');
		cy.get('#mc_list_id').children().should('have.length.greaterThan', 1); // The " — Select A List — " default option will always be present
	});
});
