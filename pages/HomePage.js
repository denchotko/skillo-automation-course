export class HomePage {
  constructor(page) {
    this.page = page;
    this.url = "/posts/all";
    this.postTitles = ".post-title";
  }

  async navigate() {
    await this.page.goto(this.url);
  }

  async getAllPostTitles() {
    // This returns an array of strings with all post titles
    return await this.page.locator(this.postTitles).allTextContents();
  }
}
