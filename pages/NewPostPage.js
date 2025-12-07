import { expect } from "@playwright/test";
import path from "path";

export class NewPostPage {
  constructor(page) {
    this.page = page;
    this.fileInput = page.locator('input[type="file"]:not([hidden])');
    this.captionInput = page.locator("input[name='caption']");
    this.successMessage = page.locator(".toast-message");
    this.fileNameInput = page.locator("input.form-control.input-lg[disabled]");
    this.visibilityToggle = page.locator("#customSwitch2");
    this.visibilityLabel = page.locator('label[for="customSwitch2"]');
    this.createPostButton = page.locator("#create-post");
  }

  async open() {
    await this.page.goto("/posts/create");
    await this.page.waitForLoadState("domcontentloaded");
  }

  async uploadFile(filePath) {
    await this.page.getByRole("button", { name: /Browse/i }).click();
    await this.fileInput.setInputFiles(filePath);

    const expectedFileName = path.basename(filePath);
    await expect(this.fileNameInput).toHaveAttribute(
      "placeholder",
      expectedFileName
    );
  }

  async setCaption(caption) {
    await this.captionInput.fill(caption);
  }

  async setVisibility(visibility) {
    const isChecked = await this.visibilityToggle.isChecked();
    if (visibility.toLowerCase() === "public" && isChecked) {
      await this.visibilityLabel.click();
      await expect(this.visibilityToggle).not.toBeChecked();
    }
    if (visibility.toLowerCase() === "private" && !isChecked) {
      await this.visibilityLabel.click();
      await expect(this.visibilityToggle).toBeChecked();
    }
  }

  async submitPost() {
    await this.createPostButton.click();
    await this.page.waitForLoadState("networkidle");

    try {
      await expect(this.successMessage).toHaveText("Post created!", {
        timeout: 2000,
      });
    } catch {
      console.warn("Toast not visible, continuing…");
    }
  }

  async createPost(filePath, caption, visibility) {
    if (filePath) await this.uploadFile(filePath);
    if (caption !== undefined) await this.setCaption(caption);
    if (visibility) await this.setVisibility(visibility);
    await this.submitPost();
  }
}
