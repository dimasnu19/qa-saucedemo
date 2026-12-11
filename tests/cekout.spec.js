const { test, expect } = require("@playwright/test");

test.describe("Fitur 3: Checkout", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page.fill("#user-name", "standard_user");
    await page.fill("#password", "secret_sauce");
    await page.click("#login-button");

    await expect(page).toHaveURL(/.*inventory.html/);

    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await page.click(".shopping_cart_link");
    await expect(page).toHaveURL(/.*cart.html/);
  });

  test("TC-07: Checkout berhasil sampai halaman konfirmasi pesanan", async ({
    page,
  }) => {
    await page.click('[data-test="checkout"]');
    await expect(page).toHaveURL(/.*checkout-step-one.html/);

    await page.fill('[data-test="firstName"]', "Budi");
    await page.fill('[data-test="lastName"]', "Santoso");
    await page.fill('[data-test="postalCode"]', "12345");
    await page.click('[data-test="continue"]');

    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await expect(page.locator(".inventory_item_name")).toHaveText(
      "Sauce Labs Backpack",
    );
    await expect(page.locator(".summary_subtotal_label")).toContainText(
      "Item total: $29.99",
    );
    await expect(page.locator(".summary_tax_label")).toContainText("Tax: $2.40");
    await expect(page.locator(".summary_total_label")).toContainText(
      "Total: $32.39",
    );

    await page.click('[data-test="finish"]');

    await expect(page).toHaveURL(/.*checkout-complete.html/);
    await expect(page.locator(".complete-header")).toHaveText(
      "Thank you for your order!",
    );

    await page.click('[data-test="back-to-products"]');
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator(".shopping_cart_badge")).toHaveCount(0);
  });

  test("TC-08: Checkout gagal jika First Name kosong", async ({ page }) => {
    await page.click('[data-test="checkout"]');

    await page.fill('[data-test="lastName"]', "Santoso");
    await page.fill('[data-test="postalCode"]', "12345");
    await page.click('[data-test="continue"]');

    await expect(page.locator('[data-test="error"]')).toContainText(
      "Error: First Name is required",
    );
  });

  test("TC-09: Checkout gagal jika Last Name kosong", async ({ page }) => {
    await page.click('[data-test="checkout"]');

    await page.fill('[data-test="firstName"]', "Budi");
    await page.fill('[data-test="postalCode"]', "12345");
    await page.click('[data-test="continue"]');

    await expect(page.locator('[data-test="error"]')).toContainText(
      "Error: Last Name is required",
    );
  });

  test("TC-10: Checkout gagal jika Postal Code kosong", async ({ page }) => {
    await page.click('[data-test="checkout"]');

    await page.fill('[data-test="firstName"]', "Budi");
    await page.fill('[data-test="lastName"]', "Santoso");
    await page.click('[data-test="continue"]');

    await expect(page.locator('[data-test="error"]')).toContainText(
      "Error: Postal Code is required",
    );
  });

  test("TC-11: Membatalkan checkout dari halaman informasi pembeli", async ({
    page,
  }) => {
    await page.click('[data-test="checkout"]');
    await expect(page).toHaveURL(/.*checkout-step-one.html/);

    await page.click('[data-test="cancel"]');
    await expect(page).toHaveURL(/.*cart.html/);
    await expect(page.locator(".cart_item")).toHaveCount(1);
  });

  test("TC-12: Membatalkan checkout dari halaman ringkasan pesanan", async ({
    page,
  }) => {
    await page.click('[data-test="checkout"]');
    await page.fill('[data-test="firstName"]', "Budi");
    await page.fill('[data-test="lastName"]', "Santoso");
    await page.fill('[data-test="postalCode"]', "12345");
    await page.click('[data-test="continue"]');

    await expect(page).toHaveURL(/.*checkout-step-two.html/);
    await page.click('[data-test="cancel"]');

    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator(".shopping_cart_badge")).toHaveText("1");
  });
});
