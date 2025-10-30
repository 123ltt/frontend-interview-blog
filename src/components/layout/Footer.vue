<template>
  <footer class="bg-gray-800 text-white py-12">
    <div class="container mx-auto px-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 class="text-xl font-semibold mb-4">前端面试博客</h3>
          <p class="text-gray-400">
            帮助有经验的前端开发者在面试中脱颖而出，展示技术深度和广度。
          </p>
          <div class="flex space-x-4 mt-6">
            <a
              href="#"
              class="text-gray-400 hover:text-white transition-all duration-300"
            >
              <i class="fa fa-github text-xl"></i>
            </a>
            <a
              href="#"
              class="text-gray-400 hover:text-white transition-all duration-300"
            >
              <i class="fa fa-linkedin text-xl"></i>
            </a>
            <a
              href="#"
              class="text-gray-400 hover:text-white transition-all duration-300"
            >
              <i class="fa fa-twitter text-xl"></i>
            </a>
          </div>
        </div>

        <div>
          <h3 class="text-lg font-semibold mb-4">快速链接</h3>
          <ul class="space-y-2">
            <li>
              <router-link
                to="/"
                class="text-gray-400 hover:text-white transition-all duration-300"
                >首页</router-link
              >
            </li>
            <li>
              <router-link
                to="/core-knowledge"
                class="text-gray-400 hover:text-white transition-all duration-300"
                >核心知识</router-link
              >
            </li>
            <li>
              <router-link
                to="/interview-questions"
                class="text-gray-400 hover:text-white transition-all duration-300"
                >面试题解</router-link
              >
            </li>
            <li>
              <router-link
                to="/project-packaging"
                class="text-gray-400 hover:text-white transition-all duration-300"
                >项目包装</router-link
              >
            </li>
            <li>
              <router-link
                to="/ai-recommendation"
                class="text-gray-400 hover:text-white transition-all duration-300"
                >AI推荐</router-link
              >
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-lg font-semibold mb-4">订阅更新</h3>
          <p class="text-gray-400 mb-4">
            订阅我们的邮件，获取最新的面试题和技术文章。
          </p>
          <form class="flex">
            <input
              type="email"
              placeholder="你的邮箱地址"
              class="px-4 py-2 w-full rounded-l-lg focus:outline-none text-gray-800"
            />
            <button
              type="submit"
              class="bg-primary hover:bg-blue-700 px-4 py-2 rounded-r-lg transition-all duration-300"
            >
              <i class="fa fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>

      <div class="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
        <p>&copy; 2025 前端面试博客. 保留所有权利.</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts"></script>

<style scoped></style>
