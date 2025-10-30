<template>
  <div class="py-16 bg-white dark:bg-gray-900">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-4">面试题解与分析</h2>
        <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          提供常见前端面试题的详细解答思路，帮助你在面试中从容应对如流
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- 面试题卡片 -->
        <div
          v-for="question in questions"
          :key="question.id"
          class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
        >
          <div class="flex justify-between items-start mb-4">
            <h3 class="text-xl font-semibold">{{ question.title }}</h3>
            <span
              class="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300"
              >{{ question.category }}</span
            >
          </div>
          <div class="text-gray-600 dark:text-gray-400 mb-4">
            <p>{{ question.content }}</p>
          </div>

          <button
            class="text-primary hover:text-blue-700 font-medium-medium flex items-center"
            @click="toggleQuestionExpansion(question.id)"
          >
            {{ isQuestionExpanded(question.id) ? "收起解答" : "查看解答" }}
            <i class="fa fa-chevron-down ml-2"></i>
          </button>

          <div
            v-if="isQuestionExpanded(question.id)"
            class="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4"
          >
            <h4 class="font-medium mb-2">详细解题步骤：</h4>
            <p class="text-gray-600 dark:text-gray-400 mb-4">
              {{ question.answer }}
            </p>

            <template v-if="question.codeExample">
              <h4 class="font-medium mb-2">代码示例：</h4>
              <pre
                class="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg overflow-x-auto"
              ><code class="language-{{ question.codeLanguage || 'javascript' }}">{{ question.codeExample }}</code></pre>
            </template>
          </div>
        </div>
      </div>

      <!-- 加载更多面试题 -->
      <div class="text-center mt-10">
        <button
          @click="loadMoreQuestions"
          class="bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg"
          :disabled="loading"
        >
          <template v-if="loading">
            <div
              class="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"
            ></div>
            加载中...
          </template>
          <template v-else>
            加载更多面试题 <i class="fa fa-refresh ml-2"></i>
          </template>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from "vue";
import { useInterviewStore } from "@/stores/interviewStore";

const interviewStore = useInterviewStore();

onMounted(() => {
  interviewStore.fetchQuestions();
});

const toggleQuestionExpansion = (id: string) => {
  interviewStore.toggleQuestionExpansion(id);
};

const isQuestionExpanded = (id: string): boolean => {
  return interviewStore.isQuestionExpanded(id);
};

const loadMoreQuestions = () => {
  interviewStore.loadMoreQuestions();
};

const { questions, loading } = interviewStore;
</script>

<style scoped></style>
