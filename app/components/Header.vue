<template>
  <UHeader title="Agent Studio">
    <template v-if="!route.path.includes('/auth/login')" #right>
      <UButton
        v-if="!isLoggedIn"
        variant="outline"
        :ui="{ base: 'hover:cursor-pointer' }"
        @click="navigateTo('/auth/login')"
        >Login</UButton
      >
      <UButton
        v-else
        variant="outline"
        color="error"
        :ui="{ base: 'hover:cursor-pointer' }"
        @click="logout"
        >Logout</UButton
      >
    </template>
  </UHeader>
</template>
<script setup lang="ts">
const session = useUserSession();

const route = useRoute();

const isLoggedIn = computed(() => session.loggedIn.value);

async function logout() {
  await session.clear();
  await session.fetch();
  navigateTo('/');
}
</script>
