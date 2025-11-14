import { defineStore } from "pinia";
import type { TArticle } from "~/types/article";

export const useArticleStore = defineStore("article", {
  state: () => ({
    articleList: [] as TArticle[],
  }),

  actions: {
    async getListArticle() {
      const { $api } = useNuxtApp();

      try {
        const response = await $api<TArticle[]>("qtim-test-work/posts/");
        this.articleList = response;
      } catch (e) {
        console.error(e);
      }
    },

    async getListArticleById(id: number) {
      const { $api } = useNuxtApp();

      try {
        const response = await $api<TArticle>("qtim-test-work/posts/" + id);
        return response;
      } catch (e) {
        console.error(e);
      }
    },
  },
});
