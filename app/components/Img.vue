<template>
  <img
    @error="$event.target.src = EmptyPhoto"
    :style="{ backgroundImage: `url(${EmptyPhoto})` }"
    class="object-cover"
    alt=""
  />
</template>

<script setup lang="ts">
import EmptyPhoto from "~/assets/icons/empty.svg";
</script>

<style scoped></style>
