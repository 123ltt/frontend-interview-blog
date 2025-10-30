import { defineStore } from "pinia";

interface AiRecommendationState {
  formData: {
    experience: string;
    level: string;
    companyType: string;
    frameworks: string[];
    focusAreas: string[];
  };
  recommendations: {
    questions: {
      id: string;
      title: string;
      category: string;
      content: string;
      answer: string;
    }[];
    plan: string[];
  };
  loading: boolean;
  showResults: boolean;
}

export const useAiRecommendationStore = defineStore("aiRecommendation", {
  state: (): AiRecommendationState => ({
    formData: {
      experience: "3-5",
      level: "senior",
      companyType: "internet",
      frameworks: [],
      focusAreas: [],
    },
    recommendations: {
      questions: [],
      plan: [],
    },
    loading: false,
    showResults: false,
  }),
  actions: {
    updateFormData(data: Partial<AiRecommendationState["formData"]>) {
      this.formData = { ...this.formData, ...data };
    },
    toggleFramework(framework: string) {
      const index = this.formData.frameworks.indexOf(framework);
      if (index === -1) {
        this.formData.frameworks.push(framework);
      } else {
        this.formData.frameworks.splice(index, 1);
      }
    },
    toggleFocusArea(area: string) {
      const index = this.formData.focusAreas.indexOf(area);
      if (index === -1) {
        this.formData.focusAreas.push(area);
      } else {
        this.formData.focusAreas.splice(index, 1);
      }
    },
    async generateRecommendations() {
      this.loading = true;
      this.showResults = false;

      try {
        // 模拟API请求
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // 基于用户选择生成推荐
        this.recommendations = {
          questions: [
            {
              id: "1",
              title: "如何设计一个大型前端项目的架构？请结合你的经验谈谈。",
              category: "架构设计",
              content:
                "这个问题考察你对前端架构设计的理解和实践经验。你应该从项目结构、模块划分、技术选型、性能优化、可扩展性等方面进行回答，并结合具体的项目案例。",
              answer:
                "设计大型前端项目架构应考虑以下几个方面：\n1. 模块化设计：将应用拆分为多个独立模块，降低耦合度\n2. 组件化开发：设计可复用组件，提高开发效率\n3. 状态管理：选择合适的状态管理方案，如Redux、Vuex等\n4. 路由设计：合理规划路由结构，支持懒加载\n5. 性能优化：代码分割、懒加载、缓存策略等\n6. 工程化：构建工具、CI/CD流程、代码规范等\n7. 可扩展性：考虑未来功能扩展和团队协作\n\n结合我之前的项目经验，我曾主导将一个单体体应用拆分为微前端架构，每个业务线作为独立子应用，通过基座应用进行整合。这样不仅仅提高了团队协作效率，还实现了按需加载，显著提升了页面性能。",
            },
            {
              id: "2",
              title:
                "React 和 Vue 的虚拟 DOM 实现有什么区别别？如何优化虚拟 DOM 的性能？",
              category: "框架原理",
              content:
                "这个问题考察你对主流前端框架底层原理的理解。你需要详细比较React和Vue的虚拟DOM实现差异，并提供优化虚拟DOM性能的具体方法。",
              answer:
                "React 和 Vue的虚拟 DOM 实现主要区别：\n1. React 使用 JSX 语法，Vue 使用模板语法（也支持JSX）\n2. React 的虚拟 DOM 是不可变的，每次更新都会创建新的虚拟 DOM 树\n3. Vue 的虚拟 DOM 是可变的，通过标记动态节点来优化更新\n4. React 使用 Fiber 架构实现增量渲染，Vue 使用响应式系统追踪依赖\n\n优化虚拟 DOM 性能的方法：\n1. 使用 key 属性帮助框架识别列表项的身份\n2. 避免不必要的渲染，如 React的 shouldComponentUpdate、React.memo，Vue 的 v-memo\n3. 拆分组件，减小更新粒度\n4. 使用不可变数据结构，便于比较差异\n5. 虚拟列表，只渲染可视区域内的元素",
            },
            {
              id: "3",
              title:
                "如何设计和实现一个前端性能监控系统？请描述关键指标和实现方案。",
              category: "性能优化",
              content:
                "这个问题考察你对前端性能监控的理解和实践经验。你需要说明关键性能指标标、数据收集方法、分析和可视化方案等。",
              answer:
                "前端性能监控系统的关键指标：\n1. 加载性能：FCP、LCP、TTFB、TTI等\n2. 渲染性能：FID、CLS、布局偏移等\n3. 运行时性能：长任务、JS执行时间、重排重绘次数等\n4. 错误监控：JS错误、资源加载错误、接口错误等\n5. 用户体验：页面响应时间、交互延迟等\n\n实现方案：\n1. 数据收集：使用Performance API、Navigation Timing API、Error事件监听等\n2. 数据上报：采用批量上报、采样上报策略，减少对主页面的影响\n3. 数据分析：建立性能基线，识别异常，分析性能瓶颈\n4. 可视化：设计直观的仪表盘，展示关键指标和趋势\n5. 告警机制：设置阈值，当性能指标超过阈值时触发告警\n\n在我之前的项目中，我曾基于这些指标设计了一套性能监控系统，通过监控数据发现了多个性能瓶颈，并针对性地进行了优化，使页面加载速度提升了40%。",
            },
            {
              id: "4",
              title:
                "请描述你对微前端架构的理解，以及在实际项目中如何落地微前端？",
              category: "架构设计",
              content:
                "这个问题考察你对微前端架构的理解和实践经验。你需要说明微前端的概念、优势、实现方案以及在实际项目中的应用。",
              answer:
                "微前端架构的理解：\n1. 将大型前端应用拆分为多个独立的小型应用\n2. 每个子应用可以独立开发、测试、部署\n3. 子应用可以使用不同的技术栈\n4. 通过基座应用整合多个子应用，实现无缝切换\n\n微前端的优势：\n1. 技术栈无关，各团队可以选择最适合的技术栈\n2. 独立开发和部署，提高开发效率\n3. 按需加载，提升性能\n4. 隔离性好，减少团队间的冲突\n\n实际项目落地：\n1. 选择合适的微前端框架，如qiankun、single-spa等\n2. 设计子应用间的通信机制\n3. 实现公共依赖的共享，减少重复加载\n4. 设计统一的路由管理方案\n5. 实现统一的身份认证和权限管理\n6. 建立CI/CD流程，支持独立部署\n\n在我之前的项目中，我曾使用qiankun框架实现了微前端架构，将一个大型电商平台拆分为商品、订单、用户等多个子应用，每个子应用由不同的团队负责，显著提高了开发效率和系统可维护性。",
            },
          ],
          plan: [
            "第1-2天：复习前端核心概念，重点关注JavaScript高级特性和浏览器原理",
            "第3-4天：深入学习框架原理，包括React和Vue的底层实现",
            "第5-6天：准备系统设计相关的知识，包括架构设计、性能优化等",
            "第7天：整理项目经验，准备STAR模式的回答",
            "第8-10天：进行模拟面试，查漏补缺",
          ],
        };

        this.showResults = true;
      } catch (error) {
        console.error("Failed to generate recommendations:", error);
      } finally {
        this.loading = false;
      }
    },
    resetForm() {
      this.formData = {
        experience: "3-5",
        level: "senior",
        companyType: "internet",
        frameworks: [],
        focusAreas: [],
      };
      this.showResults = false;
    },
  },
});
