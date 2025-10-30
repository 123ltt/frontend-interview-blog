<template>
  <div class="min-h-screen flex flex-col">
    <!-- 英雄区域 -->
    <section
      class="relative bg-gradient-to-br from-blue-500 to-indigo-600 text-white py-20 overflow-hidden"
    >
      <div class="absolute inset-0 opacity-10">
        <div
          class="absolute top-0 left-0 w-full h-full bg-[url('https://p3-doubao-search-sign.byteimg.com/tos-cn-i-be4g95zd3a/2248190984669757451~tplv-be4g95zd3a-image.jpeg?rk3s=542c0f93&x-expires=1777378767&x-signature=8LHzUBmjFYfyL%2BHXhNKzlhWdKEs%3D')] bg-cover bg-center"
        ></div>
      </div>
      <div class="container mx-auto px-4 relative z-10">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-4xl md:text-5xl font-bold mb-6 text-shadow">
            五年前端经验 · 面试博客
          </h1>
          <p class="text-xl mb-8 opacity-90">
            帮助有经验的前端开发者在面试中脱颖而出，展示技术深度和广度
          </p>
          <div class="flex flex-col sm:flex-row justify-center gap-4">
            <router-link
              to="/core-knowledge"
              class="bg-white text-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg"
            >
              开始学习 <i class="fa fa-arrow-right ml-2"></i>
            </router-link>
            <router-link
              to="/ai-recommendation"
              class="bg-blue-700 hover:bg-blue-800 px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg"
            >
              AI面试推荐 <i class="fa fa-magic ml-2"></i>
            </router-link>
          </div>
        </div>
      </div>
      <div class="absolute bottom-0 left-0 w-full">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
          class="w-full h-auto"
        >
          <path
            fill="#f9fafb"
            fill-opacity="1"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,128C672,128,768,160,864,176C960,192,1056,192,1152,176C1248,160,1344,128,1392,112L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>
    </section>

    <!-- 核心知识预览 -->
    <section class="py-16 bg-gray-50 dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">前端核心知识</h2>
          <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            深入讲解前端开发的核心概念和框架原理，帮助你在面试中展示技术深度
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <!-- JavaScript 核心 -->
          <div
            class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
          >
            <div class="text-primary text-3xl mb-4">
              <i class="fa fa-code"></i>
            </div>
            <h3 class="text-xl font-semibold mb-3">JavaScript 核心</h3>
            <ul class="space-y-2 text-gray-600 dark:text-gray-400">
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>深入理解闭包、原型链和作用域链</span>
              </li>
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>ES6+ 新特性详解与实践</span>
              </li>
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>异步编程：Promise、async/await 原理</span>
              </li>
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>事件循环机制与宏任务/微任务</span>
              </li>
            </ul>
            <router-link
              to="/core-knowledge"
              class="mt-6 inline-block text-primary hover:text-blue-700 font-medium"
            >
              查看详情 <i class="fa fa-arrow-right ml-1"></i>
            </router-link>
          </div>

          <!-- 框架原理 -->
          <div
            class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
          >
            <div class="text-primary text-3xl mb-4">
              <i class="fa fa-cubes"></i>
            </div>
            <h3 class="text-xl font-semibold mb-3">框架原理</h3>
            <ul class="space-y-2 text-gray-600 dark:text-gray-400">
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>React Hooks 原理与实现</span>
              </li>
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>Vue3 响应式系统：Proxy 与依赖收集</span>
              </li>
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>虚拟 DOM 与 Diff 算法</span>
              </li>
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>状态管理模式与实践</span>
              </li>
            </ul>
            <router-link
              to="/core-knowledge"
              class="mt-6 inline-block text-primary hover:text-blue-700 font-medium"
            >
              查看详情 <i class="fa fa-arrow-right ml-1"></i>
            </router-link>
          </div>

          <!-- 性能优化 -->
          <div
            class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
          >
            <div class="text-primary text-3xl mb-4">
              <i class="fa fa-tachometer"></i>
            </div>
            <h3 class="text-xl font-semibold mb-3">性能优化</h3>
            <ul class="space-y-2 text-gray-600 dark:text-gray-400">
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>关键加载性能优化策略</span>
              </li>
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>运行时性能优化：防抖、节流、虚拟列表</span>
              </li>
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>关键渲染路径优化</span>
              </li>
              <li class="flex items-start">
                <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                <span>性能监控与分析工具</span>
              </li>
            </ul>
            <router-link
              to="/core-knowledge"
              class="mt-6 inline-block text-primary hover:text-blue-700 font-medium"
            >
              查看详情 <i class="fa fa-arrow-right ml-1"></i>
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- 面试题解预览 -->
    <section class="py-16 bg-white dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">面试题解与分析</h2>
          <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            提供常见前端面试题的详细解答思路，帮助你在面试中从容应对如流
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- 面试题卡片 1 -->
          <div
            class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
          >
            <div class="flex justify-between items-start mb-4">
              <h3 class="text-xl font-semibold">
                Vue3 的响应式原理与 Vue2 有何区别？
              </h3>
              <span
                class="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300"
                >Vue</span
              >
            </div>
            <div class="text-gray-600 dark:text-gray-400 mb-4">
              <p>
                Vue2 使用
                <code class="bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded"
                  >Object.defineProperty</code
                >
                劫持对象属性，需要递归遍历对象且无法监听新增属性；Vue3 通过
                <code class="bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded"
                  >Proxy</code
                >
                代理整个对象，支持动态属性监听和数组索引修改，并通过
                <code class="bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded"
                  >Reflect</code
                >
                实现更安全的操作。
              </p>
            </div>
            <router-link
              to="/interview-questions"
              class="text-primary hover:text-blue-700 font-medium"
            >
              查看完整解答 <i class="fa fa-arrow-right ml-1"></i>
            </router-link>
          </div>

          <!-- 面试题卡片 2 -->
          <div
            class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
          >
            <div class="flex justify-between items-start mb-4">
              <h3 class="text-xl font-semibold">
                React 中 useEffect 的依赖数组传空和未传的区别？
              </h3>
              <span
                class="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300"
                >React</span
              >
            </div>
            <div class="text-gray-600 dark:text-gray-400 mb-4">
              <p>
                空数组表示仅在挂载时执行一次，未传则每次渲染后执行。避免循环需确保依赖项正确（如引用类型使用
                <code class="bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded"
                  >useMemo</code
                >/<code class="bg-gray-100 dark:bg-gray-700 px-1 py-0.5 rounded"
                  >useCallback</code
                >
                包裹），或拆分副作用逻辑。
              </p>
            </div>
            <router-link
              to="/interview-questions"
              class="text-primary hover:text-blue-700 font-medium"
            >
              查看完整解答 <i class="fa fa-arrow-right ml-1"></i>
            </router-link>
          </div>
        </div>

        <!-- 查看更多按钮 -->
        <div class="text-center mt-10">
          <router-link
            to="/interview-questions"
            class="bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg"
          >
            查看更多面试题 <i class="fa fa-refresh ml-2"></i>
          </router-link>
        </div>
      </div>
    </section>

    <!-- 项目包装预览 -->
    <section class="py-16 bg-gray-50 dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">简历项目包装</h2>
          <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            指导如何将工作项目转化为面试亮点，提升简历通过率
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- 项目包装技巧 -->
          <div>
            <div
              class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
            >
              <h3 class="text-xl font-semibold mb-4">项目包装技巧</h3>

              <div class="space-y-6">
                <!-- 技巧 1 -->
                <div>
                  <h4 class="font-medium text-lg mb-2 flex items-center">
                    <span
                      class="bg-blue-100 text-blue-800 w-6 h-6 rounded-full flex items-center justify-center mr-2 dark:bg-blue-900 dark:text-blue-300"
                      >1</span
                    >
                    量化成果
                  </h4>
                  <p class="text-gray-600 dark:text-gray-400 pl-8">
                    使用具体数字和百分比来描述项目成果，例如"将页面加载速度提升了40%"或"减少了30%的代码量"。
                  </p>
                </div>

                <!-- 技巧 2 -->
                <div>
                  <h4 class="font-medium text-lg mb-2 flex items-center">
                    <span
                      class="bg-blue-100 text-blue-800 w-6 h-6 rounded-full flex items-center justify-center mr-2 dark:bg-blue-900 dark:text-blue-300"
                      >2</span
                    >
                    突出技术难点
                  </h4>
                  <p class="text-gray-600 dark:text-gray-400 pl-8">
                    强调项目中遇到的技术挑战和解决方案，展示你的问题解决能力和技术深度。
                  </p>
                </div>

                <!-- 技巧 3 -->
                <div>
                  <h4 class="font-medium text-lg mb-2 flex items-center">
                    <span
                      class="bg-blue-100 text-blue-800 w-6 h-6 rounded-full flex items-center justify-center mr-2 dark:bg-blue-900 dark:text-blue-300"
                      >3</span
                    >
                    展示架构设计能力
                  </h4>
                  <p class="text-gray-600 dark:text-gray-400 pl-8">
                    描述你在项目中如何进行技术选型、架构设计和性能优化，体现你的技术视野。
                  </p>
                </div>
              </div>

              <router-link
                to="/project-packaging"
                class="mt-6 inline-block text-primary hover:text-blue-700 font-medium"
              >
                查看更多技巧 <i class="fa fa-arrow-right ml-1"></i>
              </router-link>
            </div>
          </div>

          <!-- 项目描述示例 -->
          <div>
            <div
              class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
            >
              <h3 class="text-xl font-semibold mb-4">项目描述示例</h3>

              <div class="space-y-6">
                <!-- 反面示例 -->
                <div>
                  <h4 class="font-medium text-lg mb-2 text-red-500">
                    反面示例
                  </h4>
                  <div
                    class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-gray-600 dark:text-gray-400"
                  >
                    <p>
                      负责公司官网的前端开发，使用了Vue框架，实现了页面的响应式布局和交互功能。
                    </p>
                  </div>
                </div>

                <!-- 正面示例 -->
                <div>
                  <h4 class="font-medium text-lg mb-2 text-green-500">
                    正面示例
                  </h4>
                  <div
                    class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-gray-600 dark:text-gray-400"
                  >
                    <p>
                      主导重构公司官网前端架构，采用Vue3 + Vite +
                      TypeScript技术栈，实现了以下成果：
                    </p>
                    <ul class="list-disc pl-5 mt-2 space-y-1">
                      <li>页面加载速度提升65%，首屏时间从2.8s降至0.98s</li>
                      <li>设计并实现了组件库，减少了40%的重复代码</li>
                      <li>优化了移动端体验，移动端转化率提升25%</li>
                      <li>实现了CI/CD流程，将部署时间从30分钟缩短至5分钟</li>
                    </ul>
                  </div>
                </div>
              </div>

              <router-link
                to="/project-packaging"
                class="mt-6 inline-block text-primary hover:text-blue-700 font-medium"
              >
                查看更多示例 <i class="fa fa-arrow-right ml-1"></i>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- AI推荐预览 -->
    <section class="py-16 bg-white dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold mb-4">AI面试题推荐</h2>
          <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            根据你的经验和目标公司定制个性化面试准备计划
          </p>
        </div>

        <div
          class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-8 transition-all duration-300 max-w-4xl mx-auto"
        >
          <div class="flex flex-col md:flex-row items-center">
            <div class="md:w-1/2 mb-6 md:mb-0 md:pr-8">
              <h3 class="text-2xl font-semibold mb-4">个性化面试准备</h3>
              <p class="text-gray-600 dark:text-gray-400 mb-6">
                告诉我们你的经验、目标职位和技术栈，AI将为你推荐最适合的面试题和准备计划，帮助你在面试中脱颖而出。
              </p>
              <ul class="space-y-3 mb-6">
                <li class="flex items-start">
                  <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span class="text-gray-600 dark:text-gray-400"
                    >根据你的经验水平定制问题</span
                  >
                </li>
                <li class="flex items-start">
                  <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span class="text-gray-600 dark:text-gray-400"
                    >针对目标公司类型优化准备方向</span
                  >
                </li>
                <li class="flex items-start">
                  <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span class="text-gray-600 dark:text-gray-400"
                    >提供详细的回答思路和建议</span
                  >
                </li>
                <li class="flex items-start">
                  <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
                  <span class="text-gray-600 dark:text-gray-400"
                    >生成个性化的准备计划和时间表</span
                  >
                </li>
              </ul>
              <router-link
                to="/ai-recommendation"
                class="bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 shadow-lg inline-block"
              >
                获取个性化推荐 <i class="fa fa-magic ml-2"></i>
              </router-link>
            </div>
            <div class="md:w-1/2">
              <img
                src="https://p3-doubao-search-sign.byteimg.com/tos-cn-i-be4g95zd3a/1070720752753180690~tplv-be4g95zd3a-image.jpeg?rk3s=542c0f93&x-expires=1777378767&x-signature=60N6eAR7TuT0qUZGgaaxnvJxuqA%3D"
                alt="AI面试推荐"
                class="rounded-lg shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
