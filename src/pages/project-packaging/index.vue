<template>
  <div class="py-16 bg-gray-50 dark:bg-gray-900">
    <div class="container mx-auto px-4">
      <div class="text-center mb-12">
        <h2 class="text-3xl font-bold mb-4">简历项目包装</h2>
        <p class="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          指导如何将工作项目转化为面试亮点，提升简历通过率
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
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
                    class="bg-blue-100 text-blue-800 w-6 h-6 rounded-full-full justify-center mr-2 dark:bg-blue-900 dark:text-blue-300"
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

              <!-- 技巧 4 -->
              <div>
                <h4 class="font-medium text-lg mb-2 flex items-center">
                  <span
                    class="bg-blue-100 text-blue-800 w-6 h-6 rounded-full-full flex items-center justify-center mr-2 dark:bg-blue-900 dark:text-blue-300"
                    >4</span
                  >
                  强调团队协作
                </h4>
                <p class="text-gray-600 dark:text-gray-400 pl-8">
                  描述你在团队中的角色、贡献和协作方式，展示你的团队合作能力。
                </p>
              </div>

              <!-- 技巧 5 -->
              <div>
                <h4 class="font-medium text-lg mb-2 flex items-center">
                  <span
                    class="bg-blue-100 text-blue-800 w-6 h-6 rounded-full flex items-center justify-center mr-2 dark:bg-blue-900 dark:text-blue-300"
                    >5</span
                  >
                  使用STAR法则
                </h4>
                <p class="text-gray-600 dark:text-gray-400 pl-8">
                  情境(Situation)、任务(Task)、行动(Action)、结果(Result)，结构清晰地描述项目经历。
                </p>
              </div>
            </div>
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
                <h4 class="font-medium text-lg mb-2 text-red-500">反面示例</h4>
                <div
                  class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-gray-600 dark:text-gray-400"
                >
                  <p>
                    负责公司官网的前端开发，使用了Vue框架，实现了页面的响应式布局和交互功能。
                  </p>
                </div>
                <p class="text-gray-500 dark:text-gray-400 text-sm mt-2 pl-2">
                  问题：过于简单，缺乏具体成果和技术深度，无法突出个人贡献。
                </p>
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
                <p class="text-gray-500 dark:text-gray-400 text-sm mt-2 pl-2">
                  优势：量化成果，突出技术难点，展示架构设计能力，体现个人贡献清晰可见。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 项目包装案例 -->
      <div
        class="bg-white dark:bg-gray-800 rounded-xl shadow-card hover:shadow-card-hover p-8 transition-all duration-300"
      >
        <h3 class="text-2xl font-semibold mb-6 text-center">
          项目包装案例分析
        </h3>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <!-- 案例 1 -->
          <div>
            <h4 class="text-xl font-medium mb-4">案例一：电商平台前端重构</h4>

            <div class="space-y-4">
              <div>
                <h5 class="font-medium text-lg mb-2">原始描述：</h5>
                <div
                  class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-gray-600 dark:text-gray-400"
                >
                  <p>
                    负责电商平台的前端开发，使用React框架，实现了商品列表、购物车、结算等功能。
                  </p>
                </div>
              </div>

              <div>
                <h5 class="font-medium text-lg mb-2 text-green-500">
                  包装后描述：
                </h5>
                <div
                  class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-gray-600 dark:text-gray-400"
                >
                  <p>
                    主导电商平台前端架构重构，从传统MVC迁移到React + Redux +
                    TypeScript技术栈，实现了以下成果：
                  </p>
                  <ul class="list-disc pl-5 mt-2 space-y-1">
                    <li>
                      设计并实现了基于微前端架构的多端统一解决方案，支持PC、H5和小程序
                    </li>
                    <li>优化商品列表渲染性能，从100ms减少到20ms，提升80%</li>
                    <li>
                      实现基于Web Workers的大数据量筛选功能，页面流畅度提升90%
                    </li>
                    <li>
                      设计并实现了组件库，减少了50%的重复代码，提高开发效率提升40%
                    </li>
                    <li>带领5人前端团队，3个月内完成迁移，零故障上线</li>
                  </ul>
                </div>
              </div>

              <div>
                <h5 class="font-medium text-lg mb-2">包装要点：</h5>
                <ul
                  class="list-disc pl-5 space-y-1 text-gray-600 dark:text-gray-400"
                >
                  <li>突出架构设计能力</li>
                  <li>量化性能优化成果</li>
                  <li>强调技术难点和解决方案</li>
                  <li>展示团队领导能力</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- 案例 2 -->
          <div>
            <h4 class="text-xl font-medium mb-4">案例二：数据可视化平台</h4>

            <div class="space-y-4">
              <div>
                <h5 class="font-medium text-lg mb-2">原始描述：</h5>
                <div
                  class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-gray-600 dark:text-gray-400"
                >
                  <p>
                    负责数据可视化平台的前端开发，使用ECharts实现了各类图表，包括折线图、柱状图、饼图等。
                  </p>
                </div>
              </div>

              <div>
                <h5 class="font-medium text-lg mb-2 text-green-500">
                  包装后描述：
                </h5>
                <div
                  class="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-gray-600 dark:text-gray-400"
                >
                  <p>
                    独立设计并实现企业级数据可视化平台，解决了大数据量下的性能瓶颈，实现了以下成果：
                  </p>
                  <ul class="list-disc pl-5 mt-2 space-y-1">
                    <li>
                      设计并实现了基于Canvas的高性能图表库，支持千万级数据点渲染，比ECharts性能提升300%
                    </li>
                    <li>
                      实现了数据预处理和增量更新机制，减少了60%的数据网络传输量
                    </li>
                    <li>
                      设计了可拖拽的仪表盘配置系统，非技术人员也能快速创建复杂报表
                    </li>
                    <li>
                      实现了多维数据分析和交互式探索功能，帮助业务分析效率提升50%
                    </li>
                    <li>
                      该平台已在5个业务线落地，为公司节省了约200万/年的数据分析成本
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <h5 class="font-medium text-lg mb-2">包装要点：</h5>
                <ul
                  class="list-disc pl-5 space-y-1 text-gray-600 dark:text-gray-400"
                >
                  <li>突出技术创新和性能优化</li>
                  <li>强调解决的业务问题和价值</li>
                  <li>量化业务影响和成本节约</li>
                  <li>展示产品思维和用户体验意识</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped></style>
