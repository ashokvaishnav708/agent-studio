export default defineOAuthGitHubEventHandler({
  config: {
    emailRequired: true,
  },
  async onSuccess(event, { user }) {
    // TODO: Add user to db
    await setUserSession(event, {
      user: {
        id: user.id,
        name: user.name,
      },
    });
    return sendRedirect(event, '/');
  },
  onError(event, error) {
    console.error('Github OAuth error:', error);
    return sendRedirect(event, '/');
  },
});
