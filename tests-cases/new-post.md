**ID: TC-Post-001a**: Create post and verify appears in profile list
**Description**: Ensure that when a user creates a new post, it appears in their profile grid.
**Preconditions**:

- User is logged in.
- Profile has no existing posts.
  **Test steps**:

1. Navigate to /posts/create.
2. Upload file.
3. Enter caption.
4. Select visibility (public/private).
5. Submit the post.
6. Navigate to the profile page.
   **Expected Result**:

- At least one .gallery-item card is visible.
- Post image is displayed in the profile grid.

**ID: TC-Post-001b**: Create post and verify modal content
**Description**: Ensure that when a post card is clicked, the modal shows correct details.
**Preconditions**:

- User is logged in.
- Profile has no existing posts.
  **Steps**:

1. Navigate to /posts/create.
2. Upload file (if provided).
3. Enter caption.
4. Select visibility (public/private).
5. Submit the post.
6. Navigate to the profile page.
7. Click on the first post card.
   **Expected results**:

- Modal opens (.post-modal-container visible).
- Author name is displayed.
- Caption/title matches input.
- Image/video is visible if uploaded.
- Visibility label matches selected option.

**ID: TC-Post-002**: Profile cleanup after each test
**Description**: Ensure profile is reset after each test run.
**Preconditions**: At least one post may exist after a test.
**Steps**:
1.Navigate to the profile page.
2.Delete all posts.
**Expected Result**:
Profile shows zero posts.
