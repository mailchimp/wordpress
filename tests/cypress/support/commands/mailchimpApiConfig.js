// TODO: Not sure this file belongs here, but no better place for it
import mailchimp from '@mailchimp/mailchimp_marketing';

/**
 * Mailchimp API Config
 * Ensures lazy configuration for E2E tests requiring
 * Mailchimp account modification.
 */

/**
 * Timeout for one API request, in milliseconds.
 *
 * The SDK default is 120 seconds. The Mailchimp API sometimes drops a
 * request without an answer, so a shorter timeout plus a retry recovers
 * faster than one long wait.
 */
const REQUEST_TIMEOUT = 30000;

/**
 * How many times to send a request before giving up.
 */
const MAX_ATTEMPTS = 3;

/**
 * Methods that are safe to send again after a timeout or a dropped connection.
 */
const IDEMPOTENT_METHODS = ['GET', 'PUT', 'PATCH', 'DELETE'];

/**
 * Whether a failed request should be sent again.
 *
 * A request is retried when the API is busy (429) or failing (5xx).
 * A timeout or a dropped connection is retried only for idempotent methods,
 * because a POST may have been applied before its answer was lost.
 *
 * @param {object} error      - The superagent error.
 * @param {string} httpMethod - The HTTP method of the request.
 * @returns {boolean} Whether to retry.
 */
function isRetryable(error, httpMethod) {
	const status = error?.status ?? error?.response?.status;
	if (status === 429 || status >= 500) {
		return true;
	}

	const noResponse = !status;
	return noResponse && IDEMPOTENT_METHODS.includes(String(httpMethod).toUpperCase());
}

// Configure once
let isConfigured = false;

function ensureConfigured() {
	if (!isConfigured) {
		mailchimp.setConfig({
			apiKey: Cypress.env('MAILCHIMP_API_KEY'),
			server: Cypress.env('MAILCHIMP_API_SERVER_PREFIX'),
		});
		mailchimp.timeout = REQUEST_TIMEOUT;

		// Every API method calls callApi on this shared client, so retry here.
		const callApi = mailchimp.callApi.bind(mailchimp);
		mailchimp.callApi = async (...args) => {
			const httpMethod = args[1];
			for (let attempt = 1; ; attempt++) {
				try {
					return await callApi(...args); // eslint-disable-line no-await-in-loop
				} catch (error) {
					if (attempt >= MAX_ATTEMPTS || !isRetryable(error, httpMethod)) {
						throw error;
					}
					// eslint-disable-next-line no-console
					console.warn(
						`Mailchimp API ${httpMethod} ${args[0]} failed (attempt ${attempt} of ${MAX_ATTEMPTS}): ${error.message}. Retrying.`,
					);
					// eslint-disable-next-line no-await-in-loop
					await new Promise((resolve) => {
						setTimeout(resolve, 2000 * attempt);
					});
				}
			}
		};

		isConfigured = true; // Mark as configured
	}
}

// Proxy to intercept property access and ensure configuration
export default new Proxy(mailchimp, {
	get(target, prop) {
		ensureConfigured(); // Ensure configuration before accessing any property
		return target[prop]; // Return the original property
	},
});
