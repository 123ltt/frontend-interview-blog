import { createRouter, createWebHistory } from "vue-router";
import Home from "@/pages/index.vue";
import CoreKnowledge from "@/pages/core-knowledge/index.vue";
import InterviewQuestions from "@/pages/interview-questions/index.vue";
import ProjectPackaging from "@/pages/project-packaging/index.vue";
import AiRecommendation from "@/pages/ai-recommendation/index.vue";

export const routes = [
  {
    path: "/",
    name: "home",
    component: Home,
  },
  {
    path: "/core-knowledge",
    name: "core-knowledge",
    component: CoreKnowledge,
  },
  {
    path: "/interview-questions",
    name: "interview-questions",
    component: InterviewQuestions,
  },
  {
    path: "/project-packaging",
    name: "project-packaging",
    component: ProjectPackaging,
  },
  {
    path: "/ai-recommendation",
    name: "ai-recommendation",
    component: AiRecommendation,
  },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
