<template>
  <div>
    <transition
      enter-active-class="transition ease-out duration-300"
      enter-from-class="translate-y-4 opacity-0"
      enter-to-class="translate-y-0 opacity-100"
      leave-active-class="transition ease-in duration-200"
      leave-from-class="translate-y-0 opacity-100"
      leave-to-class="translate-y-4 opacity-0"
    >
      <ul :key="list[0]?.id" class="list-articles gap-y-10">
        <li
          class="article-container"
          v-for="article in pagination <
          TArticle >
          (props.list,
          Number(useRoute().query[queryPagination]),
          props.elementsInPage)"
          :key="article.id"
        >
          <Article :article="article" />
        </li>
      </ul>
    </transition>
    <Pagination
      class="mt-[50px]"
      :current-page="Number(useRoute().query[queryPagination] ?? 1)"
      :link="`?${queryPagination}=`"
      :max="Math.floor(props.list.length / props.elementsInPage)"
      :max-view="5"
    />
  </div>
</template>

<script setup lang="ts">
import type { TArticle } from "~/types/article";
import Article from "./Article.vue";
import Pagination from "./Pagination.vue";

const props = defineProps<{
  list: TArticle[];
  queryPagination: string;
  elementsInPage: number;
}>();

function pagination<T>(
  list: T[],
  currentPage: number = 1,
  countElementsInPage: number = 10
): T[] {
  try {
    if (!currentPage) currentPage = 1;
    const start = currentPage * countElementsInPage;
    if (start >= list.length) return [];
    if (list.length - start < countElementsInPage) return list.slice(start);
    return list.slice(start, start + countElementsInPage);
  } catch (e) {
    console.error(e);
    return [];
  }
}
</script>

<style scoped>
.article-container:nth-of-type(2n + 1):deep(.preview) {
  margin: 10px 16px 10px 0;
}
.list-articles {
  display: grid;
  row-gap: 40px;
  column-gap: 32px;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
}
</style>
