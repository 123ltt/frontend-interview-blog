import { defineStore } from "pinia";

interface InterviewQuestion {
  id: string;
  title: string;
  category: string;
  content: string;
  answer: string;
  codeExample?: string;
  codeLanguage?: string;
}

interface InterviewState {
  questions: InterviewQuestion[];
  loading: boolean;
  expandedQuestionIds: string[];
}

export const useInterviewStore = defineStore("interview", {
  state: (): InterviewState => ({
    questions: [],
    loading: false,
    expandedQuestionIds: [],
  }),
  actions: {
    async fetchQuestions() {
      this.loading = true;
      try {
        // 模拟API请求
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // 实际项目中应该从API获取数据
        this.questions = [
          {
            id: "1",
            title: "Vue3 的响应式原理与 Vue2 有何区别？",
            category: "Vue",
            content:
              "Vue2 使用 Object.defineProperty 劫持对象属性，需要递归遍历对象且无法监听新增属性；Vue3 通过 Proxy 代理整个对象，支持动态属性监听和数组索引修改，并通过 Reflect 实现更安全的操作。",
            answer:
              "Vue3的响应式系统通过Proxy代理对象，拦截get/set/deleteProperty等操作。在get拦截中进行依赖收集，将当前激活的effect（副作用函数）存入全局targetMap。在set拦截中触发更新，根据targetMap找到关联的effect并执行。",
            codeExample: `function reactive(target) {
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
}`,
            codeLanguage: "javascript",
          },
          {
            id: "2",
            title: "React 中 useEffect 的依赖数组传空和未传的区别？",
            category: "React",
            content:
              "空数组表示仅在挂载时执行一次，未传则每次渲染后执行。避免循环需确保依赖项正确（如引用类型使用 useMemo/useCallback 包裹），或拆分副作用逻辑。",
            answer:
              "useEffect 是 React 中用于处理副作用的 Hook。当依赖数组为空时，effect 只会在组件挂载时执行一次，类似于 class 组件的 componentDidMount。当不传递依赖数组时，effect 会在每次组件渲染后执行，类似于 class 组件的 componentDidUpdate。\n\n闭包陷阱是使用 useEffect 时常见的问题，通常是因为没有正确设置依赖数组导致的。解决方法包括：\n1. 将依赖项添加到依赖数组中\n2. 使用函数式更新\n3. 使用 useRef 保存最新值",
            codeExample: `// 闭包陷阱示例
function Timer() {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    const id = setInterval(() => {
      setCount(count + 1); // 始终捕获初始count=0
    }, 1000);
    return () => clearInterval(id);
  }, []); // 空依赖数组
  
  return <div>{count}</div>;
}

// 解决方案
useEffect(() => {
  const id = setInterval(() => {
    setCount(prevCount => prevCount + 1);
  }, 1000);
  return () => clearInterval(id);
}, []);`,
            codeLanguage: "jsx",
          },
          {
            id: "3",
            title: "如何实现图片懒加载？有哪些优化策略？",
            category: "性能",
            content:
              "懒加载通过监听滚动事件或 Intersection Observer 判断元素是否进入视口，动态设置 src 属性。",
            answer:
              '图片懒加载是一种优化技术，用于延迟加载屏幕外的图片，从而减少初始加载时间和数据使用。\n\n实现方式：\n1. 使用 Intersection Observer API（推荐）\n2. 监听 scroll 事件（传统方式）\n3. 使用原生 loading="lazy" 属性（最简单）\n\n优化策略：\n1. 使用适当的占位符（低质量模糊图片、纯色等）\n2. 预加载关键图片\n3. 使用响应式图片（srcset 和 sizes 属性）\n4. 使用现代图片格式（WebP、AVIF 等）\n5. 实现错误处理和重试机制',
            codeExample: `// 使用 Intersection Observer 实现懒加载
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
}`,
            codeLanguage: "javascript",
          },
          {
            id: "4",
            title: "HTTP/3 的主要特性及其对前端性能的影响？",
            category: "网络",
            content:
              "HTTP/3 基于 QUIC 协议，是 HTTP 协议的最新版本，旨在解决 HTTP/2 中的一些性能问题。",
            answer:
              "HTTP/3 是 HTTP 协议的第三个主要版本，基于 QUIC 传输协议，而不是 TCP。\n\n主要特性：\n1. 0-RTT 连接建立：减少首次连接的延迟\n2. 多路复用：避免队头阻塞问题\n3. 改进的拥塞控制：基于 BBR 算法\n4. 连接迁移：支持网络切换时保持连接\n5. 内置 TLS 1.3 加密：提高安全性\n\n对前端性能的影响：\n1. 减少页面加载时间，尤其是在弱网环境下\n2. 改善用户体验，特别是对于移动设备用户\n3. 减少连接建立时间，提高首屏加载速度\n4. 对于实时应用（如视频通话、在线游戏）有显著提升",
          },
        ];
      } catch (error) {
        console.error("Failed to fetch interview questions:", error);
      } finally {
        this.loading = false;
      }
    },
    toggleQuestionExpansion(id: string) {
      const index = this.expandedQuestionIds.indexOf(id);
      if (index === -1) {
        this.expandedQuestionIds.push(id);
      } else {
        this.expandedQuestionIds.splice(index, 1);
      }
    },
    isQuestionExpanded(id: string): boolean {
      return this.expandedQuestionIds.includes(id);
    },
    async loadMoreQuestions() {
      this.loading = true;
      try {
        // 模拟加载更多数据
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // 实际项目中应该从API获取更多数据
        const newQuestions: InterviewQuestion[] = [
          {
            id: "5",
            title: "如何设计一个大型前端项目的架构？请结合你的经验谈谈。",
            category: "架构设计",
            content:
              "这个问题考察你对前端架构设计的理解和实践经验。你应该从项目结构、模块划分、技术选型、性能优化、可扩展性等方面进行回答，并结合具体的项目案例。",
            answer:
              "设计大型前端项目架构应考虑以下几个方面：\n1. 模块化设计：将应用拆分为多个独立模块，降低耦合度\n2. 组件化开发：设计可复用组件，提高开发效率\n3. 状态管理：选择合适的状态管理方案，如Redux、Vuex等\n4. 路由设计：合理规划路由结构，支持懒加载\n5. 性能优化：代码分割、懒加载、缓存策略等\n6. 工程化：构建工具、CI/CD流程、代码规范等\n7. 可扩展性：考虑未来功能扩展和团队协作\n\n结合我之前的项目经验，我曾主导将一个单体应用拆分为微前端架构，每个业务线作为独立子应用，通过基座应用进行整合。这样不仅提高了团队协作效率，还实现了按需加载，显著提升了页面性能。",
          },
          {
            id: "6",
            title:
              "React 和 Vue 的虚拟 DOM 实现有什么区别？如何优化虚拟 DOM 的性能？",
            category: "框架原理",
            content:
              "这个问题考察你对主流前端框架底层原理的理解。你需要详细比较React和Vue的虚拟DOM实现差异，并提供优化虚拟DOM性能的具体方法。",
            answer:
              "React 和 Vue 的虚拟 DOM 实现主要区别：\n1. React 使用 JSX 语法，Vue 使用模板语法（也支持JSX）\n2. React 的虚拟 DOM 是不可变的，每次更新都会创建新的虚拟 DOM 树\n3. Vue 的虚拟 DOM 是可变的，通过标记动态节点来优化更新\n4. React 使用 Fiber 架构实现增量渲染，Vue 使用响应式系统追踪依赖\n\n优化虚拟 DOM 性能的方法：\n1. 使用 key 属性帮助框架识别列表项的身份\n2. 避免不必要的渲染，如 React 的 shouldComponentUpdate、React.memo，Vue 的 v-memo\n3. 拆分组件，减小更新粒度\n4. 使用不可变数据结构，便于比较差异\n5. 虚拟列表，只渲染可视区域内的元素",
          },
        ];

        this.questions = [...this.questions, ...newQuestions];
      } catch (error) {
        console.error("Failed to load more questions:", error);
      } finally {
        this.loading = false;
      }
    },
  },
});
