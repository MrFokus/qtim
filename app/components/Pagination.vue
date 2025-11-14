<template>
  <nav class="flex gap-2">
    <nuxt-link
      v-if="props.currentPage > 1"
      :href="`${props.link}${props.currentPage - 1}`"
      class="pagination-btn"
    >
      <img
        src="@/assets/icons/chevron-right.svg"
        class="size-6 rotate-180"
        alt=""
      />
    </nuxt-link>

    <nuxt-link
      v-for="p in pages"
      :key="p"
      :href="`${props.link}${p}`"
      class="pagination-btn"
      :class="{ active: p === props.currentPage }"
    >
      {{ p }}
    </nuxt-link>

    <nuxt-link
      v-if="props.currentPage < props.max"
      :href="`${props.link}${props.currentPage + 1}`"
      class="pagination-btn"
    >
      <img src="@/assets/icons/chevron-right.svg" class="size-6" alt="" />
    </nuxt-link>
  </nav>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  max: number;
  maxView: number;
  currentPage: number;
  link: string;
}>();

const pages = computed(() => {
  const half = Math.floor(props.maxView / 2);
  let start = Math.max(1, props.currentPage - half);
  let end = Math.min(props.max, start + props.maxView - 1);

  if (end - start + 1 < props.maxView) {
    start = Math.max(1, end - props.maxView + 1);
  }

  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
});
</script>

<style scoped></style>
