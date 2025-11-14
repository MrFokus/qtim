<template>
  <section
    class="h-[900px] flex flex-col w-full justify-end relative mt-[140px] bg-primary"
  >
    <div class="absolute top-[140px]">
      <p>Is there a project?</p>
      <p
        class="underline-skip w-fit text-[112px] pb-3 underline underline-offset-12 decoration-[1px]"
      >
        Let's work <br />
        together
      </p>
    </div>
    <ul class="w-[152px] absolute top-[215px] right-[16%] flex flex-col gap-8">
      <li>
        <p>For all questions</p>
        <p class="mt-3">+7 (920) 278—00—68</p>
        <p>qtim@agency.com</p>
      </li>
      <li>
        <p>Office in Russia</p>
        <p class="mt-3">139 Ruben Station Lake Drew, NM 52678</p>
        <nuxt-link
          class="flex mt-2 items-center cursor-pointer justify-center bg-secondary-active rounded-full size-8"
        >
          <img src="@/assets/icons/tg.svg" alt="" />
        </nuxt-link>
      </li>
      <li>
        <p>Office in Dubai</p>
        <p class="mt-3">139 Ruben Station Lake Drew, NM 52678</p>
        <nuxt-link
          class="mt-2 flex items-center cursor-pointer justify-center bg-secondary-active rounded-full size-8"
        >
          <img src="@/assets/icons/tg.svg" alt="" />
        </nuxt-link>
      </li>
    </ul>
    <div class="flex justify-between items-end">
      <ul class="flex gap-8 mb-[30px]">
        <li>
          <nuxt-link
            class="underline text-base underline-offset-4 cursor-pointer"
            >Facebook</nuxt-link
          >
        </li>
        <li>
          <nuxt-link
            class="underline text-base underline-offset-4 cursor-pointer"
            >Instagram</nuxt-link
          >
        </li>
        <li>
          <nuxt-link
            class="underline text-base underline-offset-4 cursor-pointer"
            >Telegram</nuxt-link
          >
        </li>
      </ul>
      <div class="h-[180px] overflow-hidden">
        <button
          class="size-[358px] text-[32px] cursor-pointer relative text-white bg-secondary-active rounded-full"
        >
          <span class="absolute top-[122px] left-0 right-0 mx-auto"> Go </span>
        </button>
      </div>
      <ul class="flex gap-8 mb-[30px]">
        <li>
          <nuxt-link
            class="underline text-base underline-offset-4 cursor-pointer"
            >Behance</nuxt-link
          >
        </li>
        <li>
          <nuxt-link
            class="underline text-base underline-offset-4 cursor-pointer"
            >Linkedn</nuxt-link
          >
        </li>
        <li>
          <nuxt-link
            class="underline text-base underline-offset-4 cursor-pointer"
            >Privacy Policy</nuxt-link
          >
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped></style>
