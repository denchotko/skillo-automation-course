import { expect } from "@playwright/test";

export class ProfilePage {
  constructor(page) {
    this.page = page;
    this.postCards = page.locator(".gallery-item");

    // Modal elements
    this.modalContainer = page.locator(".post-modal-container");
    this.modalUser = this.modalContainer.locator(".post-user");
    this.modalTitle = this.modalContainer.locator(".post-title");
    this.modalImage = this.modalContainer.locator(".post-modal-img img");
    this.modalVisibility = this.modalContainer.locator(".post-status-label");

    //Filter buttons (outside modal, in profile header)
    this.filterAll = page.locator(".post-filter-buttons .btn-all");
    this.filterPublic = page.locator(".post-filter-buttons .btn-public");
    this.filterPrivate = page.locator(".post-filter-buttons .btn-private");
  }

  async open(userId) {
    await this.page.goto(`/users/${userId}`);
    await this.page.waitForLoadState("domcontentloaded");
  }

  async deleteAllPosts() {
    const count = await this.postCards.count();
    for (let i = 0; i < count; i++) {
      await this.postCards.nth(0).locator(".delete-button").click();
      await this.page
        .locator(".toast-message")
        .waitFor({ state: "visible", timeout: 2000 })
        .catch(() => {
          console.log("Toast not visible, continuing…");
        });
    }
  }

  async assertPostCardVisible() {
    // Just check that at least one post card is visible
    await expect(this.postCards.first()).toBeVisible({ timeout: 10000 });
  }

  async openPostModalLatest() {
    const count = await this.postCards.count();
    const card = this.postCards.nth(count - 1);
    await expect(card).toBeVisible({ timeout: 10000 });
    await card.click();
    await expect(this.modalContainer).toBeVisible({ timeout: 5000 });
  }
  async closeModal() {
    await this.page.locator(".post-modal-container .close").click();
    await expect(this.modalContainer).toBeHidden({ timeout: 5000 });
  }

  async assertFullPostContent(expectedUsername, caption, file) {
    await expect(this.modalUser).toContainText(expectedUsername);

    if (caption) {
      await expect(this.modalTitle).toContainText(caption);
    }
    if (file) {
      await expect(this.modalImage).toBeVisible();
    }
  }

  async assertPostVisibility(caption, visibility) {
    if (visibility.toLowerCase() === "public") {
      await this.filterPublic.click();
      await expect(this.postCards).toContainText(caption);
    }
    if (visibility.toLowerCase() === "private") {
      await this.filterPrivate.click();
      await expect(this.postCards).toContainText(caption);
    }
  }
}
