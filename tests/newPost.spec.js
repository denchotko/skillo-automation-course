import { test, expect } from "./fixtures/authenticate.js";
import { NewPostPage } from "../pages/NewPostPage.js";
import { ProfilePage } from "../pages/ProfilePage.js";
import { postCases } from "../test-data/testData.js";

test.describe("New Post creation with profile verification", () => {
  let newPostPage;
  let profilePage;
  let author;
  let username;

  test.beforeEach(async ({ loggedInPage, user }) => {
    newPostPage = new NewPostPage(loggedInPage);
    profilePage = new ProfilePage(loggedInPage);
    author = user.id; //numeric id
    username = user.username; //visible username

    // Ensure profile starts clean
    await profilePage.open(author);
    await profilePage.deleteAllPosts();
    await expect(profilePage.postCards).toHaveCount(0);
  });

  for (const c of postCases) {
    // Case A: Verify post card appears in profile list
    test(`${c.name} appears in profile list`, async () => {
      await newPostPage.open();
      await newPostPage.createPost(c.file, c.caption, c.visibility);

      await profilePage.open(author);
      await profilePage.assertPostCardVisible(); // checks at least one card exists
    });

    // Case B: Verify post modal shows full content + visibility
    test(`${c.name} open post container`, async () => {
      await newPostPage.open();
      await newPostPage.createPost(c.file, c.caption, c.visibility);

      await profilePage.open(author);
      await profilePage.openPostModalLatest();
      await profilePage.assertFullPostContent(
        username,
        c.caption,
        c.expectedFile
      );

      // Close modal before interacting with filters
      await profilePage.closeModal();
      await profilePage.assertPostVisibility(c.caption, c.expectedVisibility);
    });
  }

  test.afterEach(async () => {
    await profilePage.open(author);
    await profilePage.deleteAllPosts();
    await expect(profilePage.postCards).toHaveCount(0);
  });
});
