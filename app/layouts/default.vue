<template>
  <div class="*:px-[max(112px,calc((100vw-1440px)/2))]">
    <Header class="!px-10" />
    <slot> </slot>
    <FooterSection />
  </div>
</template>

<script setup lang="ts">
import FooterSection from "~/components/FooterSection.vue";
import Header from "~/components/Header.vue";
</script>

<style scoped></style>
