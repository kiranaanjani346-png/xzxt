<template>
  <div class="sidebar-container">
    <div class="header">
      <div class="logo-wrapper">
        <div class="logo">logo</div>
      </div>
      <div class="title-wrapper">
        <div class="title">薪酬管理系统</div>
      </div>
    </div>
    <el-menu
      :default-active="activeIndex"
      class="nav-menu"
      background-color="#ffffff"
      text-color="#4b5563"
      active-text-color="#0052d9"
      @select="handleMenuSelect"
    >
      <el-menu-item
        v-for="(item, index) in menuItems"
        :key="index"
        :index="String(index)"
      >
        <template #title>
          <img :src="getImageUrl(item.icon)" class="menu-icon" />
          <span>{{ item.label }}</span>
        </template>
      </el-menu-item>
    </el-menu>
  </div>
</template>

<script setup>
import { ref, watch } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

// 动态导入图片资源
const svgModules = import.meta.glob("/src/assets/page1/*.svg", { eager: true });

const getImageUrl = (filename) => {
  const key = `/src/assets/page1/${filename}`;
  const module = svgModules[key];

  if (!module) {
    console.warn(`[Image Warning] 找不到图片：${key}`);
    return "";
  }

  return module.default || module;
};

// 菜单数据配置
const activeIndex = ref("0");
const menuItems = [
  { label: "首页", icon: "i-7.svg", path: "/" },
  { label: "组织管理", icon: "i-8.svg", path: "/organization" },
  { label: "人员管理", icon: "i-9.svg", path: "/staff" },
  { label: "薪酬录入", icon: "i-10.svg", path: "/salary-import" },
  { label: "薪酬查询", icon: "i-11.svg", path: "/salary" },
  { label: "角色管理", icon: "i-12.svg", path: "/role" },
  { label: "菜单管理", icon: "i-13.svg", path: "/menu" },
];

// 处理菜单选择
const handleMenuSelect = (index) => {
  const item = menuItems[parseInt(index)];
  if (item && item.path) {
    router.push(item.path);
  }
};

// 根据当前路由设置激活菜单
watch(
  () => route.path,
  (newPath) => {
    const index = menuItems.findIndex((item) => item.path === newPath);
    if (index !== -1) {
      activeIndex.value = String(index);
    }
  },
  { immediate: true }
);
</script>

<style lang="scss" scoped>
.sidebar-container {
  width: 220px;
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  box-shadow:
    0px 2px 4px -2px rgba(0, 0, 0, 0.1),
    0px 4px 6px -1px rgba(0, 0, 0, 0.1);
  overflow: hidden;

  .header {
    height: 65px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-bottom: 1px solid #f3f4f6;
    background: rgba(0, 0, 0, 0);

    .logo-wrapper {
      margin-right: 8px;
      flex-shrink: 0;

      .logo {
        color: #0052d9;
        font-family: "Inter";
        font-size: 24px;
        line-height: 32px;
        font-weight: 400;
        white-space: nowrap;
      }
    }

    .title-wrapper {
      .title {
        color: #000000;
        font-family: "Roboto";
        font-size: 18px;
        line-height: 28px;
        font-weight: 600;
        white-space: nowrap;
      }
    }
  }

  .nav-menu {
    flex: 1;
    border-right: none;
    padding: 16px 0;

    :deep(.el-menu-item) {
      height: 48px;
      line-height: 48px;
      padding: 0 16px !important;
      margin-bottom: 4px;
      border-radius: 0 12px 12px 0;

      &:hover {
        background-color: rgba(0, 82, 217, 0.05) !important;
      }

      &.is-active {
        background-color: rgba(0, 82, 217, 0.1) !important;
        color: #0052d9;
      }

      .menu-icon {
        width: 24px;
        height: 16px;
        margin-right: 8px;
        vertical-align: middle;
      }
    }
  }
}
</style>
