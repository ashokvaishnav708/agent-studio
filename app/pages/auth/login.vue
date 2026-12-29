<template>
  <UCard title="Login" :ui="{ root: 'w-100', body: 'flex flex-col gap-2' }">
    <UForm :ui="{ base: 'flex flex-col gap-1' }" :schema :state="formValue" @submit="onLogin">
      <UFormField label="Email">
        <UInput
          :ui="{ root: 'w-full' }"
          v-model="formValue.email"
          placeholder="sample@agent-studio.com"
          required
        />
      </UFormField>
      <UFormField label="Password">
        <UInput
          :ui="{ root: 'w-full' }"
          v-model="formValue.password"
          placeholder="************"
          required
        />
      </UFormField>
      <UButton type="submit" block :ui="{ base: 'hover:cursor-pointer my-2' }" variant="outline"
        >Login</UButton
      >
      <span class="text-gray-500 text-sm mx-auto"
        >Not registered yet? <a class="text-primary" href="/auth/register">Click here</a></span
      >
    </UForm>
    <span class="text-gray-500 mx-auto">Or</span>
    <UButton block variant="outline" icon="mdi-github" to="/oauth/github"
      >Login with Github</UButton
    >
  </UCard>
</template>
<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import { z } from 'zod/v4';

const session = useUserSession();

const schema = z.object({
  email: z.email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
});

type Schema = z.output<typeof schema>;

const formValue = ref<Schema>({
  email: '',
  password: '',
});

async function onLogin(event: FormSubmitEvent<Schema>) {
  await $fetch('/api/auth/login', { method: 'POST', body: formValue.value });
  await session.fetch();
  navigateTo('/');
}
</script>
