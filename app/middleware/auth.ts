import { defineNuxtRouteMiddleware } from 'nuxt/app';

export default defineNuxtRouteMiddleware(async () => {
  const session = useUserSession();

  if (!session.loggedIn.value) {
    return navigateTo('/auth/login');
  }
});
