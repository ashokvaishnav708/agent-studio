<template>
  <UCard title="Register" :ui="{ root: 'w-100' }">
    <UForm :ui="{ base: 'flex flex-col gap-1' }" :schema :state="formValue" @submit="onRegister">
      <UFormField label="Full name">
        <UInput
          :ui="{ root: 'w-full' }"
          v-model="formValue.name"
          placeholder="Enter your name"
          required
        />
      </UFormField>
      <UFormField label="Email">
        <UInput
          :ui="{ root: 'w-full' }"
          v-model="formValue.email"
          placeholder="sample@agent-studio.com"
          type="email"
          required
        />
      </UFormField>
      <UFormField label="Password">
        <UInput
          :ui="{ root: 'w-full' }"
          v-model="formValue.password"
          placeholder="***********"
          type="password"
          required
        />
      </UFormField>
      <UFormField label="Confirm password">
        <UInput
          :ui="{ root: 'w-full' }"
          v-model="formValue.passwordConfirm"
          placeholder="***********"
          type="password"
          required
        />
      </UFormField>
      <UButton type="submit" block :ui="{ base: 'hover:cursor-pointer my-2' }" variant="outline"
        >Register</UButton
      >
      <span class="text-gray-500 text-sm mx-auto"
        >Already have an account? <a class="text-primary" href="/auth/login">Click here</a></span
      >
    </UForm>
  </UCard>
</template>
<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui';
import { z } from 'zod/v4';

const session = useUserSession();

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters long'),
  passwordConfirm: z.string().check((data) => {
    if (data.value !== formValue.value.password) {
      data.issues.push({
        code: 'custom',
        path: ['passwordConfirm'],
        message: 'Password do not match',
        input: data.value,
      });
    }
  }),
});

type Schema = z.output<typeof schema>;

const formValue = ref<Schema>({
  name: '',
  email: '',
  password: '',
  passwordConfirm: '',
});

async function onRegister(event: FormSubmitEvent<Schema>) {
  await $fetch('/api/auth/register', { method: 'POST', body: formValue.value });
  await session.fetch();
  navigateTo('/');
}
</script>
