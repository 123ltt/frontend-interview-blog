<template>
  <div class="py-16 bg-gray-50 dark:bg-gray-900">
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
          <button
            class="mt-6 text-primary hover:text-blue-700 font-medium flex items-center"
            @click="toggleContent('js-core')"
          >
            查看详情 <i class="fa fa-chevron-down ml-2"></i>
          </button>
          <div id="js-core" class="mt-4 hidden">
            <div
              class="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4"
            >
              <h4 class="font-medium mb-2">事件循环机制详解</h4>
              <p class="text-gray-600 dark:text-gray-400 mb-4">
                JavaScript引擎首先执行同步代码，当遇到异步操作时，将这些异步操作交给浏览器的相关模块处理，然后继续执行后续的同步代码。当异步操作完成时，会将对应的回调函数放入任务队列。事件循环不断从任务队列中取出任务执行，先执行微任务队列中的所有任务，再执行宏任务队列中的一个任务，然后重复这个过程。
              </p>

              <h4 class="font-medium mb-2">代码示例：</h4>
              <pre
                class="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg overflow-x-auto"
              ><code class="language-javascript">console.log('Start');
  
  setTimeout(() => {
    console.log('Timeout');
  }, 0);
  
  Promise.resolve().then(() => {
    console.log('Promise');
  });
  
  console.log('End');
  
  // 输出顺序: Start -> End -> Promise -> Timeout</code></pre>
            </div>
          </div>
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
          <button
            class="mt-6 text-primary hover:text-blue-700 font-medium flex items-center"
            @click="toggleContent('frameworks')"
          >
            查看详情 <i class="fa fa-chevron-down ml-2"></i>
          </button>
          <div id="frameworks" class="mt-4 hidden">
            <div
              class="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4"
            >
              <h4 class="font-medium mb-2">Vue3 响应式原理深度解析</h4>
              <p class="text-gray-600 dark:text-gray-400 mb-4">
                Vue3的响应式系统通过Proxy代理对象，拦截get/set/deleteProperty等操作。在get拦截中进行依赖收集，将当前激活的effect（副作用函数）存入全局targetMap。在set拦截中触发更新，根据targetMap找到关联的effect并执行。
              </p>

              <h4 class="font-medium mb-2">代码示例：</h4>
              <pre
                class="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg overflow-x-auto"
              ><code class="language-javascript">function reactive(target) {
    return new Proxy(target, {
      get(target, key, receiver) {
        track(target, key);
        return Reflect.get(target, key, receiver);
      },
      set(target, key, value, receiver) {
        const oldValue = target[key];
        const result = Reflect.set(target, key, value, receiver);
        if (hasChanged(value, oldValue)) {
          trigger(target, key);
        }
        return result;
      }
    });
  }</code></pre>
            </div>
          </div>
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
              <span>关键键加载性能优化策略</span>
            </li>
            <li class="flex items items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>运行时性能优化：防抖、节流流、虚拟列表</span>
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
          <button
            class="mt-6 text-primary hover:text-blue-700 font-medium-medium flex items-center"
            @click="toggleContent('performance')"
          >
            查看详情 <i class="fa fa-chevron-down ml-2"></i>
          </button>
          <div id="performance" class="mt-4 hidden">
            <div
              class="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4"
            >
              <h4 class="font-medium mb-2">前端加载性能性能优化策略</h4>
              <p class="text-gray-600 dark:text-gray-400 mb-4">
                前端加载性能优化是提升用户体验的关键，主要包括资源加载优化、渲染性能优化和运行时性能优化三个方面。
              </p>

              <h4 class="font-medium mb-2">关键加载优化：</h4>
              <ul class="list-disc pl-5 mb-4 text-gray-600 dark:text-gray-400">
                <li>资源压缩与合并</li>
                <li>懒图片优化：WebP格式、响应式图片</li>
                <li>懒加载与预加载</li>
                <li>CDN加速</li>
                <li>HTTP/2 多路复用</li>
              </ul>

              <h4 class="font-medium mb-2">代码示例：图片懒加载</h4>
              <pre
                class="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg overflow-x-auto"
              ><code class="language-javascript">// 使用 Intersection Observer 实现图片懒加载
  function lazyLoad(images) {
    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          observer.unobserve(img);
        }
      });
    });
    
    images.forEach(img => {
      observer.observe(img);
    });
  }</code></pre>
            </div>
          </div>
        </div>

        <!-- 工程化 -->
        <div
          class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
        >
          <div class="text-primary text-3xl mb-4">
            <i class="fa fa-cogs"></i>
          </div>
          <h3 class="text-xl font-semibold mb-3">工程化</h3>
          <ul class="space-y-2 text-gray-600 dark:text-gray-400">
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>构建工具：Webpack、Vite 配置与优化</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>Babel 与 TypeScript 配置</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>CI/CD 流程与自动化部署</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>Monorepo 项目管理</span>
            </li>
          </ul>
          <button
            class="mt-6 text-primary hover:text-blue-700 font-medium flex items-center"
            @click="toggleContent('engineering')"
          >
            查看详情 <i class="fa fa-chevron-down ml-2"></i>
          </button>
          <div id="engineering" class="mt-4 hidden">
            <div
              class="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4"
            >
              <h4 class="font-medium mb-2">Webpack 性能优化</h4>
              <p class="text-gray-600 dark:text-gray-400 mb-4">
                Webpack
                是前端工程化的核心工具，合理的配置可以显著提升构建性能和产物质量。
              </p>

              <h4 class="font-medium mb-2">优化策略：</h4>
              <ul class="list-disc pl-5 mb-4 text-gray-600 dark:text-gray-400">
                <li>代码分割（Code Splitting）</li>
                <li>Tree Shaking 移除未使用代码</li>
                <li>缓存策略：hash、chunkhash、contenthash</li>
                <li>Loader 优化：include/exclude、缓存</li>
                <li>插件优化：合理使用插件，避免不必要的插件</li>
              </ul>

              <h4 class="font-medium mb-2">代码示例：Webpack 代码分割</h4>
              <pre
                class="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg overflow-x-auto"
              ><code class="language-javascript">// webpack.config.js
  module.exports = {
    optimization: {
      splitChunks: {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
        },
      },
    },
  };</code></pre>
            </div>
          </div>
        </div>

        <!-- 跨端开发 -->
        <div
          class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
        >
          <div class="text-primary text-3xl mb-4">
            <i class="fa fa-mobile"></i>
          </div>
          <h3 class="text-xl font-semibold mb-3">跨端开发</h3>
          <ul class="space-y-2 text-gray-600 dark:text-gray-400">
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>响应式设计与移动端适配</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>小程序开发：微信、支付宝</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>React Native 与 Flutter</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>Electron 桌面应用开发</span>
            </li>
          </ul>
          <button
            class="mt-6 text-primary hover:text-blue-700 font-medium flex items-center"
            @click="toggleContent('cross-platform')"
          >
            查看详情 <i class="fa fa-chevron-down ml-2"></i>
          </button>
          <div id="cross-platform" class="mt-4 hidden">
            <div
              class="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4"
            >
              <h4 class="font-medium mb-2">移动端适配方案</h4>
              <p class="text-gray-600 dark:text-gray-400 mb-4">
                移动端适配是前端开发的重要挑战，需要考虑不同屏幕尺寸、分辨率和设备特性。
              </p>

              <h4 class="font-medium mb-2">常见适配方案：</h4>
              <ul class="list-disc pl-5 mb-4 text-gray-600 dark:text-gray-400">
                <li>媒体查询（Media Query）</li>
                <li>rem 适配：根据屏幕宽度动态设置根元素字体大小</li>
                <li>vw/vh 单位：视口宽度/高度的百分比</li>
                <li>Flexbox 与 Grid 布局</li>
                <li>响应式图片：srcset 与 sizes 属性</li>
              </ul>

              <h4 class="font-medium mb-2">代码示例：rem 适配</h4>
              <pre
                class="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg overflow-x-auto"
              ><code class="language-javascript">// 根据屏幕宽度设置根元素字体大小
  function setRemUnit() {
    const docEl = document.documentElement;
    const screenWidth = docEl.clientWidth;
    // 设计稿宽度为 750px 时，1rem = 100px
    const rem = screenWidth / 7.5;
    docEl.style.fontSize = rem + 'px';
  }
  
  setRemUnit();
  window.addEventListener('resize', setRemUnit);</code></pre>
            </div>
          </div>
        </div>

        <!-- 网络与安全 -->
        <div
          class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-6 transition-all duration-300"
        >
          <div class="text-primary text-3xl mb-4">
            <i class="fa fa-shield"></i>
          </div>
          <h3 class="text-xl font-semibold mb-3">网络与安全</h3>
          <ul class="space-y-2 text-gray-600 dark:text-gray-400">
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>HTTP/HTTPS 协议详解</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>浏览器缓存机制</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>跨域解决方案</span>
            </li>
            <li class="flex items-start">
              <i class="fa fa-check-circle text-green-500 mt-1 mr-2"></i>
              <span>XSS/CSRF 防护</span>
            </li>
          </ul>
          <button
            class="mt-6 text-primary hover:text-blue-700 font-medium flex items-center"
            @click="toggleContent('network-security')"
          >
            查看详情 <i class="fa fa-chevron-down ml-2"></i>
          </button>
          <div id="network-security" class="mt-4 hidden">
            <div
              class="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4"
            >
              <h4 class="font-medium mb-2">浏览器缓存机制</h4>
              <p class="text-gray-600 dark:text-gray-400 mb-4">
                浏览器缓存是提升Web性能的重要手段，主要分为强缓存和协商缓存。
              </p>

              <h4 class="font-medium mb-2">强缓存：</h4>
              <ul class="list-disc pl-5 mb-4 text-gray-600 dark:text-gray-400">
                <li>Expires：HTTP/1.0，基于服务器时间</li>
                <li>Cache-Control：HTTP/1.1，优先级高于Expires</li>
                <li>常见值：max-age、public、private、no-cache、no-store</li>
              </ul>

              <h4 class="font-medium mb-2">协商缓存：</h4>
              <ul class="list-disc pl-5 mb-4 text-gray-600 dark:text-gray-400">
                <li>Last-Modified / If-Modified-Since：基于文件修改时间</li>
                <li>ETag / If-None-Match：基于文件内容哈希值</li>
              </ul>

              <h4 class="font-medium mb-2">缓存策略建议：</h4>
              <ul class="list-disc pl-5 text-gray-600 dark:text-gray-400">
                <li>HTML：协商缓存（避免缓存）</li>
                <li>CSS/JS：强缓存 + 文件名哈希（长期内容变化时文件名变化）</li>
                <li>图片：强缓存 + 很长的过期时间</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";

const contentVisible = ref<Record<string, boolean>>({});

const toggleContent = (id: string) => {
  contentVisible.value[id] = !contentVisible.value[id];
};
</script>

<style scoped></style>
