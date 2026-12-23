# Mailchimp List Subscribe Form

> Add a Mailchimp signup form block, widget, or shortcode to your WordPress site.

[![Support Level](https://img.shields.io/badge/support-active-green.svg?label=Support)](#support-level) [![GPL-2.0-or-later License](https://img.shields.io/github/license/mailchimp/wordpress?label=License)](https://github.com/mailchimp/wordpress/blob/develop/LICENSE.md) ![WordPress Plugin Version](https://img.shields.io/wordpress/plugin/v/mailchimp?label=Version) ![WordPress Minimum](https://img.shields.io/wordpress/plugin/wp-version/mailchimp?label=WordPress%20minimum) ![PHP Minimum](https://img.shields.io/wordpress/plugin/required-php/mailchimp?label=PHP%20minimum) ![WordPress Tested Up To](https://img.shields.io/wordpress/plugin/tested/mailchimp?label=WordPress) [![E2E Cypress Tests](https://github.com/mailchimp/wordpress/actions/workflows/e2e.yml/badge.svg)](https://github.com/mailchimp/wordpress/actions/workflows/e2e.yml) [![PHP Compatibility](https://github.com/mailchimp/wordpress/actions/workflows/php-compat.yml/badge.svg)](https://github.com/mailchimp/wordpress/actions/workflows/php-compat.yml) [![PHP Linting](https://github.com/mailchimp/wordpress/actions/workflows/phpcs.yml/badge.svg)](https://github.com/mailchimp/wordpress/actions/workflows/phpcs.yml) [![JS Linting](https://github.com/mailchimp/wordpress/actions/workflows/eslint.yml/badge.svg)](https://github.com/mailchimp/wordpress/actions/workflows/eslint.yml)

## Overview

![Mailchimp List Subscribe Form block within the block inserter.](https://github.com/mailchimp/wordpress/blob/develop/.wordpress-org/screenshot-1.jpg?raw=true)

Use the Mailchimp List Subscribe plugin to quickly add a Mailchimp signup form block, widget, or shortcode to your WordPress site.

![Mailchimp Block default state.](https://github.com/mailchimp/wordpress/blob/develop/.wordpress-org/screenshot-2.jpg?raw=true)

After installation, if you already have a Mailchimp account, you'll log in with that account and then proceed to configure settings.

If you don't have an account, you can create one directly in the plugin. After entering in all your personal details, you'll need to activate your account via an email that will be sent to you. Once done, you'll proceed to configure settings.

On the settings screen, you'll select your Mailchimp list, choose merge fields and groups, and configure other options. Once done, you can now add the block, widget, or shortcode (`[mailchimpsf_form]`) to your site. Typically, installation and setup will take about 5-10 minutes, and absolutely everything can be done via the WordPress Setting GUI, with no file editing at all.

![Mailchimp List Subscribe Form block previewing sign up form headers, fields, and button.](https://github.com/mailchimp/wordpress/blob/develop/.wordpress-org/screenshot-3.jpg?raw=true)

WordPress.com compatibility is limited to Business tier users only. [How to add a signup form if you have a WordPress.com site](https://mailchimp.com/help/ways-to-add-a-signup-form-in-wordpress/).

## Access Token Encryption

Starting in version 1.6.0, authentication has changed to use OAuth. As part of this process, we retrieve an access token that can be used to make API requests. To provide a high-level of security, this access token is encrypted before being stored in the WordPress database. In order to ensure this access token can be decrypted when used, the plugin relies on certain security constants that should remain unchanged.

With no additional configuration, we use the standard `LOGGED_IN_KEY` and `LOGGED_IN_SALT` constants that are normally set in your site's `wp-config.php` file. Some sites make use of security plugins that rotate these constants on a periodic basis. When this happens, we won't be able to decrypt the access token and you’ll need to reconnect your Mailchimp account to generate a new access token.

To prevent such issues, it is recommended to define two additional constants in your site's `wp-config.php` file: `MAILCHIMP_SF_ENCRYPTION_KEY` and `MAILCHIMP_SF_ENCRYPTION_SALT`. These constants should consist of a combination of characters, preferably at least 32 characters long. Once set, these values should not be changed. For strong values, you can copy some of the values from the [WordPress Secret Key Generator](https://api.wordpress.org/secret-key/1.1/salt/) and use them. You'll end up with additional code like the following in your `wp-config.php` file:

```php
define( 'MAILCHIMP_SF_ENCRYPTION_KEY', 'put your unique phrase here' );
define( 'MAILCHIMP_SF_ENCRYPTION_SALT', 'put your unique phrase here' );
```

If these constants are added after you've already authenticated with Mailchimp, you will need to reconnect your account. To avoid this, you can copy the values from `LOGGED_IN_KEY` and `LOGGED_IN_SALT` (if they exist) to `MAILCHIMP_SF_ENCRYPTION_KEY` and `MAILCHIMP_SF_ENCRYPTION_SALT` respectively.

## Form Analytics

The **Analytics** screen shows how many times your signup forms were viewed and submitted. To count views, the plugin sends a small request from the visitor's browser to `admin-ajax.php` each time a page with a signup form loads. A page with forms for more than one list sends one request per list. This request also runs on pages served from a full-page cache. The plugin stores daily totals for each list and form in your WordPress database. It does not store any information about the visitor.

Form analytics is enabled by default. To disable it, go to the **Mailchimp** settings screen, clear the checkbox under **Enable form analytics?** and save your changes. The plugin then stops sending the request and stops counting views and signups. Your forms keep working, and the data already collected is kept.

If your site uses a full-page cache, clear it after you change this setting or the filter. Until you do, pages cached while form analytics was enabled keep sending the request, and the plugin ignores it. Pages cached while form analytics was disabled do not count views after you enable it again.

Developers can use the `mailchimp_sf_analytics_enabled` filter in a theme or a plugin. The filter overrides the setting. For example, this code disables form analytics:

```php
add_filter( 'mailchimp_sf_analytics_enabled', '__return_false' );
```

## Installation

This section describes how to install the plugin and get started using it.

### Version 2.8+

1. Unzip our archive and upload the entire mailchimp directory to your `/wp-content/plugins/ directory`.
2. Activate the plugin through the **Plugins** menu in WordPress.
3. Navigate to the **Mailchimp** menu.

![Connecting your Mailchimp account to WordPress via OAuth.](https://github.com/mailchimp/wordpress/blob/develop/.wordpress-org/screenshot-4.jpg?raw=true)

![Creating a new Mailchimp account.](https://github.com/mailchimp/wordpress/blob/develop/.wordpress-org/screenshot-7.jpg?raw=true)

4. Click the Log in button and proceed through the OAuth flow, logging in to your Mailchimp account and authorizing the application. If you don't have an acccount, instead click the "Create an account" button to create one.

![Logged in to your Mailchimp account and selecting a list to connect to.](https://github.com/mailchimp/wordpress/blob/develop/.wordpress-org/screenshot-5.jpg?raw=true)

5. Select the list where you want to send new Mailchimp subscribers.

6. Optional: Turn **Merge Fields** and **Groups** on or off. Navigate to **Appearance**, and click **Widgets**. Drag the Mailchimp Widget into one of your Widget Areas.

![Configuring extra fields on your Signup Form (optional).](https://github.com/mailchimp/wordpress/blob/develop/.wordpress-org/screenshot-6.jpg?raw=true)

7. Optional: turn on user synchronization to sync WordPress users to Mailchimp.

![Configuring user synchronization settings.](https://github.com/mailchimp/wordpress/blob/develop/.wordpress-org/screenshot-8.jpg?raw=true)

## Upgrading

If you are upgrading to version 1.2.1 and you used the widget in your sidebar previously, all you need to do is drag the `Mailchimp Widget` back into the sidebar, visit the Mailchimp settings page (which will have maintained your prior settings), click the "Update List" button, and you're done!

If you are upgrading to version 1.6.0, you will need to updated any references to display function `mailchimpSF_signup_form` to `mailchimp_sf_signup_form`.

## Frequently Asked Questions

### Why am I not seeing all my fields in my form?

You need to ensure that the fields are enabled both in your Mailchimp account (Audience > Signup forms) and in the settings of this plugin.  Once the fields are enabled in both places, then they'll appear in the editor and frontend of your site.

### How can I translate “MailChimp List Subscribe Form”?

Internationalization (i18n) is available on GlotPress at [https://translate.wordpress.org/projects/wp-plugins/mailchimp/](https://translate.wordpress.org/projects/wp-plugins/mailchimp/).  Any assistance [translating the plugin](https://translate.wordpress.org/projects/wp-plugins/mailchimp/) is greatly appreciated!

## Development

### Pre-requisites

| Tool | Version |
| --- | --- |
| Node.js | 24 |
| npm | 11 |
| Composer | 2 |
| PHP | 7.4 or later |
| WordPress | 6.6 or later |

`composer.json` sets `config.platform.php` to `7.4`, so Composer only installs packages that run on PHP 7.4.

### Set up

1. Run `nvm use`.
2. Run `npm install`.
3. Run `composer install`.
4. Run `npm run build`.

### npm scripts

| Script | What it does |
| --- | --- |
| `npm run build` | Builds the production JS and CSS into `dist/` with 10up-toolkit. |
| `npm start` | Builds in development mode and rebuilds when a file changes. |
| `npm run lint-js` | Runs ESLint on `assets/js` and `includes`. |
| `npm run format-js` | Runs ESLint with `--fix` on `assets/js` and `includes`. |
| `npm run lint-style` | Runs Stylelint on the CSS and SCSS in `assets/css` and `includes`. |
| `npm run env:start` | Starts the wp-env Docker environment for the E2E tests. |
| `npm run env:stop` | Stops the wp-env environment. |
| `npm run env:destroy` | Deletes the wp-env environment and its data. |
| `npm run cypress:run` | Runs all E2E tests in headless Chrome. |
| `npm run cypress:open` | Opens the Cypress app to run E2E tests one at a time. |

### Composer scripts

| Script | What it does |
| --- | --- |
| `composer run lint` | Runs PHPCS with the 10up-Default ruleset in `phpcs.xml`. CI runs `vendor/bin/phpcs-changed` on changed lines only. |

To check PHP 7.4 compatibility, run `vendor/bin/phpcs --standard=./phpcs-compat.xml -p -s .`.

### Known caveats

- CI lints only the changed JS files, with `10up-toolkit lint-js`. CI does not lint CSS.
- Action Scheduler stays on 3.x. Version 4 needs WordPress 6.8, and the plugin supports WordPress 6.6.
- Cypress stays on 15.x. Cypress 16 removes `cy.exec()`, and `cy.wpCli()` from `@10up/cypress-wp-utils` still uses it. Cypress 16 also removes `Cypress.env()`, which the tests use. Cypress 15 prints a deprecation warning for `Cypress.env()`.

## E2E tests

The `tests` directory contains end-to-end tests for the project, utilizing Cypress to run tests in an environment created using wp-env.

### Pre-requisites

- Node.js 24 (see `.nvmrc`)
- Docker
- Create an account in [Mailchimp](https://mailchimp.com/)

### Run E2E tests in local

1. Run `npm install`.
2. Run `npm run build`.
3. Run `npm run env:start`.
4. Duplicate the `.env.test.sample` file and rename `.env.test`. Populate this file with your own Mailchimp account credentials.
    - **NOTE:** Use a test account that does not require 2FA. 2FA will fail some of the tests.
5. Set your Mailchimp account up
    - Name the audience in your Mailchimp test account "10up". Required for `settings.test.js`.
    - Enable all merge fields. From your Mailchimp account home page -> `/audience/settings/` -> Edit merge fields/tags -> Set all merge fields to "visible". Required for `settings.test.js`.
6. Run `npm run cypress:run`. You can also run `npm run cypress:open` to run tests in UI mode.

## Support Level

**Active:** Mailchimp is actively working on this, and we expect to continue work for the foreseeable future including keeping tested up to the most recent version of WordPress.  Bug reports, feature requests, questions, and pull requests are welcome.
