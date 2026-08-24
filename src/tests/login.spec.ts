import { test, expect } from '@playwright/test';
import { LoginPage } from '@pages/LoginPage';
import { createLogger } from '@utils/logger';

const log = createLogger('login.spec');

test.describe('TTACart - Login', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await test.step('Open the TTACart login page', async () => {
            log.info('Opening the TTACart login page');
            await loginPage.open();
        });
    });

    test('logs in with valid credentials @p0', async ({ page }) => {
        await test.step('Login as standard_user', async () => {
            log.info('Logging in as standard_user');
            await loginPage.login('standard_user', 'secret_sauce');
        });

        await test.step('Verify login form is no longer shown', async () => {
            log.info('Asserting login form is hidden after login');
            await expect(page.locator('[data-test="login-button"]')).toBeHidden();
        });
    });

    /*
    test('shows error for locked out user', async ({ page }) => {
        await test.step('Login as locked_out_user', async () => {
            log.info('Logging in as locked_out_user');
            await loginPage.login('locked_out_user', 'secret_sauce');
        });

        await test.step('Verify error message is shown', async () => {
            log.info('Asserting error message for locked out user');
            await expect(loginPage.getErrorMessage()).resolves.toContain(
                'Sorry, this user has been locked out.',
            );
        });
    });
    */
});
