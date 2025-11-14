<template>
  <main>
    <h1 class="text-h1 mt-[119px] mb-[73px]">{{ article?.title }}</h1>
    <div class="flex flex-col gap-[80px]">
      <Img
        class="w-full aspect-video min-h-[700px]"
        :src="article?.image"
        alt=""
      />
      <div class="w-[695px] flex flex-col gap-8">
        <span class="text-base">About</span>
        <p class="text-h4">{{ article?.description }}</p>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import Img from "~/components/Img.vue";
import { useArticleStore } from "~/store/article";
import type { TArticle } from "~/types/article";

const articleStore = useArticleStore();
const article = ref<TArticle>();
const route = useRoute();

async function getArticle() {
  if (route.params.id) {
    article.value = await articleStore.getListArticleById(
      Number(route.params.id)
    );
  }
}

getArticle();
</script>

<style scoped></style>
