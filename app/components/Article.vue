<template>
  <div class="article flex flex-col gap-6 h-full">
    <Img class="aspect-square" :src="article.image" alt="" />
    <div class="relative flex flex-col text-20 gap-3 justify-between h-full">
      <p class="preview line-clamp-3 overflow-hidden">
        {{ article.preview }}
      </p>
      <nuxt-link
        class="detail-link text-primary absolute bottom-[-24px] left-0"
        :to="`/article/${article.id}`"
        >Read more</nuxt-link
      >
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TArticle } from "~/types/article";
import Img from "./Img.vue";

const props = defineProps<{
  article: TArticle;
}>();
</script>
<style scoped>
.article .detail-link {
  height: 0;
  opacity: 0;
  transition: all 0.3s;
}
.article {
  transition: transform 0.3s;
}
.article:hover {
  transform: translateY(-20px);
}
.article:hover .detail-link {
  height: 24px;
  opacity: 1;
}
</style>
