// Initialize state to store the popup reference
const state = {};

/**
 * Intercepts calls to window.open() to keep a reference to the new window
 */
Cypress.Commands.add('capturePopup', () => {
	cy.window().then((win) => {
		const { open } = win;
		cy.stub(win, 'open').callsFake((...params) => {
			// Capture the reference to the popup
			state.popup = open(...params);
			return state.popup;
		});
	});
});

/**
 * Returns a wrapped body of a captured popup
 *
 * The body is read once. If the popup loads a new page, use cy.popupGet().
 */
Cypress.Commands.add('popup', () => {
	const popup = Cypress.$(state.popup.document);
	return cy.wrap(popup.contents().find('body'));
});

/**
 * Finds an element in the page that the captured popup shows now.
 *
 * cy.popup() keeps the body of the page that was open when it ran, so it
 * cannot see a page that loads later. This command reads the popup's
 * current document on every retry, until the element exists or the timeout ends.
 *
 * @param {string} selector         - The selector to find.
 * @param {object} options          - Options.
 * @param {number} options.timeout  - How long to wait, in milliseconds.
 */
Cypress.Commands.add('popupGet', (selector, { timeout = 60000 } = {}) => {
	const find = () => {
		try {
			return Cypress.$(state.popup.document).find(selector);
		} catch (e) {
			// The popup is between two pages, or closed.
			return Cypress.$();
		}
	};

	// Describes the popup's current page, so a failure shows where the popup stopped.
	const describePage = () => {
		try {
			const doc = state.popup.document;
			const text = Cypress.$(doc.body).text().replace(/\s+/g, ' ').trim().slice(0, 300);
			return `${doc.location.href} "${text}"`;
		} catch (e) {
			return 'unavailable';
		}
	};

	return cy
		.wrap(null, { log: false, timeout })
		.should(() => {
			expect(
				find(),
				`popup element ${selector} (popup page: ${describePage()})`,
			).to.have.length.greaterThan(0);
		})
		.then(() => find());
});

/**
 * Waits until the captured popup is closed.
 *
 * @param {object} options          - Options.
 * @param {number} options.timeout  - How long to wait, in milliseconds.
 */
Cypress.Commands.add('popupClosed', ({ timeout = 60000 } = {}) => {
	return cy.wrap(null, { log: false, timeout }).should(() => {
		expect(!state.popup || state.popup.closed, 'popup is closed').to.equal(true);
	});
});
