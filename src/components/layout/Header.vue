<template>
  <header
    class="sticky top-0 z-50 bg-white dark:bg-gray-900 shadow-md transition-all duration-300"
  >
    <nav class="container mx-auto px-4 py-4 flex justify-between items-center">
      <div class="flex items-center space-x-2">
        <span class="text-primary text-2xl"><i class="fa fa-code"></i></span>
        <h1 class="text-xl font-bold">前端面试博客</h1>
      </div>

      <div class="hidden md:flex space-x-8">
        <router-link
          to="/"
          class="hover:text-primary transition-all duration-300"
          >首页</router-link
        >
        <router-link
          to="/core-knowledge"
          class="hover:text-primary transition-all duration-300"
          >核心知识</router-link
        >
        <router-link
          to="/interview-questions"
          class="hover:text-primary transition-all duration-300"
          >面试题解</router-link
        >
        <router-link
          to="/project-packaging"
          class="hover:text-primary transition-all duration-300"
          >项目包装</router-link
        >
        <router-link
          to="/ai-recommendation"
          class="hover:text-primary transition-all duration-300"
          >AI推荐</router-link
        >
      </div>

      <div class="flex items-center space-x-4">
        <button
          @click="toggleTheme"
          class="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
        >
          <i class="fa fa-moon-o dark:hidden"></i>
          <i class="fa fa-sun-o hidden dark:block"></i>
        </button>
        <button
          @click="toggleMobileMenu"
          class="md:hidden p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300"
        >
          <i class="fa fa-bars"></i>
        </button>
      </div>
    </nav>

    <!-- 移动端菜单 -->
    <div
      v-if="mobileMenuOpen"
      class="md:hidden bg-white dark:bg-gray-900 shadow-lg absolute w-full transition-all duration-300"
    >
      <div class="container mx-auto px-4 py-2 flex flex-col space-y-3">
        <router-link
          to="/"
          class="py-2 hover:text-primary transition-all duration-300"
          @click="toggleMobileMenu"
          >首页</router-link
        >
        <router-link
          to="/core-knowledge"
          class="py-2 hover:text-primary transition-all duration-300"
          @click="toggleMobileMenu"
          >核心知识</router-link
        >
        <router-link
          to="/interview-questions"
          class="py-2 hover:text-primary transition-all duration-300"
          @click="toggleMobileMenu"
          >面试题解</router-link
        >
        <router-link
          to="/project-packaging"
          class="py-2 hover:text-primary transition-all duration-300"
          @click="toggleMobileMenu"
          >项目包装</router-link
        >
        <router-link
          to="/ai-recommendation"
          class="py-2 hover:text-primary transition-all duration-300"
          @click="toggleMobileMenu"
          >AI推荐</router-link
        >
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { useThemeStore } from "@/stores/themeStore";

const themeStore = useThemeStore();
const mobileMenuOpen = ref(false);

const toggleTheme = () => {
  themeStore.toggleTheme();
};

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};

onMounted(() => {
  themeStore.initTheme();
});
</script>

<style scoped></style>
