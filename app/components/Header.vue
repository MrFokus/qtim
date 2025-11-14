<template>
  <header class="flex w-full h-[121px] items-center justify-between px-10">
    <nuxt-link to="/"
      ><img class="w-[84px] h-fit" src="@/assets/icons/logo.svg" alt=""
    /></nuxt-link>
    <div class="flex gap-[91px] items-center">
      <nav class="flex gap-[58px]">
        <nuxt-link class="text-btn" to="#">Works</nuxt-link>
        <nuxt-link class="text-btn" to="#">About</nuxt-link>
      </nav>

      <div class="flex gap-4 h-fit items-center">
        <button
          class="p-2.5 flex items-center justify-center border-2 size-[52px] cursor-pointer aspect-square border-[rgba(0,0,0,0.10)] rounded-full"
        >
          <img class="size-6" src="@/assets/icons/kingdom.svg" alt="" />
        </button>
        <button class="primary-btn">Let’s work</button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts"></script>

<style scoped></style>
