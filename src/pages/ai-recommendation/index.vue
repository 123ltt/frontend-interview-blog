<template>
  <div class="py-16 bg-white dark:bg-gray-900">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-4">AI面试题推荐</h2>
        <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          根据你的经验和目标公司定制个性化面试准备计划
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- 表单部分 -->
        <div
          class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
        >
          <h3 class="text-xl font-semibold mb-6">个人信息</h3>

          <form @submit.prevent="generateRecommendations">
            <!-- 经验年限 -->
            <div class="mb-4">
              <label
                class="block text-gray-700 dark:text-gray-300 mb-2"
                for="experience"
              >
                前端开发经验
              </label>
              <select
                id="experience"
                v-model="formData.experience"
                class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white"
              >
                <option value="1-3">1-3年</option>
                <option value="3-5" selected>3-5年</option>
                <option value="5-8">5-8年</option>
                <option value="8+">8年以上</option>
              </select>
            </div>

            <!-- 目标职位 -->
            <div class="mb-4">
              <label
                class="block text-gray-700 dark:text-gray-300 mb-2"
                for="level"
              >
                目标职位级别
              </label>
              <select
                id="level"
                v-model="formData.level"
                class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white"
              >
                <option value="junior">初级工程师</option>
                <option value="mid">中级工程师</option>
                <option value="senior" selected>高级工程师</option>
                <option value="staff">资深工程师</option>
                <option value="tech-lead">技术负责人</option>
              </select>
            </div>

            <!-- 目标公司类型 -->
            <div class="mb-4">
              <label
                class="block text-gray-700 dark:text-gray-300 mb-2"
                for="companyType"
              >
                目标公司类型
              </label>
              <select
                id="companyType"
                v-model="formData.companyType"
                class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary dark:bg-gray-700 dark:text-white"
              >
                <option value="internet" selected>互联网公司</option>
                <option value="finance">金融科技</option>
                <option value="ecommerce">电商平台</option>
                <option value="enterprise">游戏公司</option>
                <option value="startup">创业公司</option>
                <option value="enterprise">企业级应用</option>
              </select>
            </div>

            <!-- 技术栈 -->
            <div class="mb-4">
              <label class="block text-gray-700 dark:text-gray-300 mb-2">
                熟悉的技术栈 (可多选)
              </label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <label
                  class="flex items-center flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg-1 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="react"
                    v-model="formData.frameworks"
                    class="mr-2"
                  />
                  React
                </label>
                <label
                  class="flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="vue"
                    v-model="formData.frameworks"
                    class="mr-2"
                  />
                  Vue
                </label>
                <label
                  class="flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="angular"
                    v-model="formData.frameworks"
                    class="mr-2"
                  />
                  Angular
                </label>
                <label
                  class="flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="typescript"
                    v-model="formData.frameworks"
                    class="mr-2"
                  />
                  TypeScript
                </label>
                <label
                  class="flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="node"
                    v-model="formData.frameworks"
                    class="mr-2"
                  />
                  Node.js
                </label>
                <label
                  class="flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="webpack"
                    v-model="formData.frameworks"
                    class="mr-2"
                  />
                  Webpack
                </label>
              </div>
            </div>

            <!-- 关注领域 -->
            <div class="mb-6">
              <label class="block text-gray-700 dark:text-gray-300 mb-2">
                关注领域 (可多选)
              </label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <label
                  class="flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="performance"
                    v-model="formData.focusAreas"
                    class="mr-2"
                  />
                  性能优化
                </label>
                <label
                  class="flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="architecture"
                    v-model="formData.focusAreas"
                    class="mr-2"
                  />
                  架构设计
                </label>
                <label
                  class="flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="security"
                    v-model="formData.focusAreas"
                    class="mr-2"
                  />
                  前端安全
                </label>
                <label
                  class="flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="mobile"
                    v-model="formData.focusAreas"
                    class="mr-2"
                  />
                  移动端开发
                </label>
                <label
                  class="flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="engineering"
                    v-model="formData.focusAreas"
                    class="mr-2"
                  />
                  工程化
                </label>
                <label
                  class="flex items-center p-2 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer dark:bg-gray-700 dark:text-white"
                >
                  <input
                    type="checkbox"
                    value="ai"
                    v-model="formData.focusAreas"
                    class="mr-2"
                  />
                  AI+前端
                </label>
              </div>
            </div>

            <!-- 提交按钮 -->
            <button
              type="submit"
              class="w-full bg-primary hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 shadow-lg"
              :disabled="loading"
            >
              <template v-if="loading">
                <div
                  class="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
                ></div>
                生成中...
              </template>
              <template v-else>
                生成个性化推荐 <i class="fa fa-magic ml-2"></i>
              </template>
            </button>
          </form>
        </div>

        <!-- 结果部分 -->
        <div>
          <div
            v-if="showResults"
            class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300 h-full"
          >
            <h3 class="text-xl font-semibold mb-6">个性化推荐结果</h3>

            <!-- 推荐面试题 -->
            <div class="mb-6">
              <h4 class="font-medium text-lg mb-3">推荐面试题</h4>
              <div class="space-y-4">
                <div
                  v-for="(question, index) in recommendations.questions"
                  :key="question.id"
                  class="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
                >
                  <h5 class="font-medium mb-2 flex items-center">
                    <span
                      class="bg-blue-100 text-blue-800 w-6 h-6 rounded-full flex items-center justify-center mr-2 dark:bg-blue-900 dark:text-blue-300"
                      >{{ index + 1 }}</span
                    >
                    {{ question.title }}
                  </h5>
                  <p class="text-gray-600 dark:text-gray-400 text-sm">
                    {{ question.content }}
                  </p>
                </div>
              </div>
            </div>

            <!-- 准备计划 -->
            <div>
              <h4 class="font-medium text-lg mb-3">一周准备计划</h4>
              <div class="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                <ul class="space-y-3">
                  <li
                    v-for="(item, index) in recommendations.plan"
                    :key="index"
                    class="flex items-start"
                  >
                    <i
                      class="fa fa-calendar-check-o text-green-500 mt-1 mr-2"
                    ></i>
                    <span class="text-gray-600 dark:text-gray-400">{{
                      item
                    }}</span>
                  </li>
                </ul>
              </div>
            </div>

            <!-- 下载按钮 -->
            <div class="mt-6 text-center">
              <button
                class="bg-gray-200 hover:bg-gray-300 text-gray-800 dark:bg-gray-700 dark:hover:bg-gray-600 dark:text-white font-medium py-2 px-4 rounded-lg transition-all duration-300"
              >
                <i class="fa fa-download mr-2"></i> 下载完整推荐报告
              </button>
            </div>
          </div>

          <!-- 初始状态 -->
          <div
            v-else
            class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300 h-full flex flex-col items-center justify-center text-center"
          >
            <img
              src="https://p3-doubao-search-sign.byteimg.com/tos-cn-i-be4g95zd3a/1070720752753180690~tplv-be4g95zd3a-image.jpeg?rk3s=542c0f93&x-expires=1777378767&x-signature=60N6eAR7TuT0qUZGgaaxnvJxuqA%3D"
              alt="AI面试推荐"
              class="rounded-lg shadow-lg w-3/4 mb-6"
            />
            <h3 class="text-xl font-semibold mb-3">个性化面试准备</h3>
            <p class="text-gray-600 dark:text-gray-400">
              填写左侧表单，AI将为你推荐最适合的面试题和准备计划，帮助你在面试中脱颖而出。
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useAiRecommendationStore } from "@/stores/aiRecommendationStore";

const aiRecommendationStore = useAiRecommendationStore();

const generateRecommendations = () => {
  aiRecommendationStore.generateRecommendations();
};

const { formData, recommendations, loading, showResults } =
  aiRecommendationStore;
</script>

<style scoped></style>
