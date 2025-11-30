import { expect } from "@playwright/test";
export class NewPostPage {
  constructor(page) {
    this.page = page;
    this.url = "posts/create";
    // Define locatiors
    this.imageUploadInput = page.locator("#choose-file");
    this.imageDropZone = page.locator('input[type="file"]');
    this.captionInput = page.locator("#text");
    this.privateOption = page.locator('label:has-text("Private")');
    this.publicOption = page.locator('label:has-text("Public")');
    this.createPostButton = page.locator("#create-post");
    this.fileNameRow = page.locator("input.form-control.input-lg");
  }

  async open() {
    await this.page.goto(this.url);
  }

  async createPost(
    filePath,
    caption,
    privacy = "public",
    uploadType = "browse"
  ) {
    //Upload image
    if (uploadType === "drop") {
      const dataTransfer = await this.page.evaluateHandle(
        () => new DataTransfer()
      );
      await this.imageUploadInput.setInputFiles(filePath);
      await this.imageDropZone.dispatchEvent("drop", { dataTransfer });
    } else {
      await this.hiddenFileInput.setInputFiles(filePath);
    }
    //Add caption
    await this.captionInput.fill(caption);

    // Set privacy
    if (privacy === "private") {
      await this.privateOption.check();
    } else {
      await this.publicOption.check();
    }

    // Click create
    await this.createPostButton.click();

    // Assert success
    await expect(this.successMessage).toHaveText("Post created!");
  }
  // New method to assert file name
  async assertFileName(expectedFileName) {
    // If the app sets the file name as value
    await expect(this.fileNameInput).toHaveValue(expectedFileName);
  }
}
