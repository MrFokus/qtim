<template>
  <main>
    <h1 class="text-h1 mb-[60px] mt-[120px]">Articles</h1>
    <ArticlesList
      :elementsInPage="8"
      queryPagination="articles"
      :list="articleStore.articleList"
    />
  </main>
</template>

<script setup lang="ts">
import ArticlesList from "~/components/ArticlesList.vue";
import { useArticleStore } from "~/store/article";

const articleStore = useArticleStore();

articleStore.getListArticle();
</script>

<style scoped>
.underline-skip {
  text-decoration-skip-ink: auto; /* автоматически пропускает "хвосты" букв */
}
</style>
