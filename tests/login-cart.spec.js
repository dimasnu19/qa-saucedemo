const { test, expect } = require("@playwright/test");

test.describe("Fitur 1: Login & Fitur 2: Keranjang Belanja", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("TC-01: Login valid dengan standard_user", async ({ page }) => {
    await page.fill("#user-name", "standard_user");
    await page.fill("#password", "secret_sauce");
    await page.click("#login-button");

    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator(".title")).toHaveText("Products");
  });

  test("TC-02: Login gagal dengan password salah", async ({ page }) => {
    await page.fill("#user-name", "standard_user");
    await page.fill("#password", "password_salah");
    await page.click("#login-button");

    await expect(page.locator('[data-test="error"]')).toContainText(
      "Username and password do not match",
    );
  });

  test("TC-03: Login ditolak untuk locked_out_user", async ({ page }) => {
    await page.fill("#user-name", "locked_out_user");
    await page.fill("#password", "secret_sauce");
    await page.click("#login-button");

    await expect(page.locator('[data-test="error"]')).toContainText(
      "Sorry, this user has been locked out.",
    );
  });

  test("TC-04: Login dengan kredensial kosong", async ({ page }) => {
    await page.click("#login-button");

    await expect(page.locator('[data-test="error"]')).toContainText(
      "Username is required",
    );
  });

  test("TC-05: Menambahkan 1 produk ke keranjang", async ({ page }) => {
    await page.fill("#user-name", "standard_user");
    await page.fill("#password", "secret_sauce");
    await page.click("#login-button");

    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
    await expect(
      page.locator('[data-test="remove-sauce-labs-backpack"]'),
    ).toBeVisible();
  });

  test("TC-06: Menghapus produk dari halaman keranjang", async ({ page }) => {
    await page.fill("#user-name", "standard_user");
    await page.fill("#password", "secret_sauce");
    await page.click("#login-button");

    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click(".shopping_cart_link");
    await page.click('[data-test="remove-sauce-labs-backpack"]');

    await expect(page.locator(".cart_item")).toHaveCount(0);
    await expect(page.locator(".shopping_cart_badge")).toHaveCount(0);
  });
});
