<template>
  <div class="page-container">
    <div class="layout-wrapper">
      <!-- 侧边栏区域 -->
      <Page11 class="sidebar" />

      <!-- 主内容区域 -->
      <div class="main-content">
        <!-- 头部区域 -->
        <Page12 class="header" />

        <!-- 主要内容区域 -->
        <Page13 class="content" />
      </div>
    </div>
  </div>
</template>

<script setup>
import Page11 from "./components/page1-1.vue";
import Page12 from "./components/page1-2.vue";
import Page13 from "./components/page1-3.vue";
</script>

<style lang="scss" scoped>
.page-container {
  width: 100%;
  min-height: 100vh;
  background: #f9fafb;
  display: flex;
  justify-content: center;
  align-items: flex-start;
}

.layout-wrapper {
  width: 100%;
  max-width: 1440px;
  display: flex;
  min-height: 1042px;
}

.sidebar {
  flex: 0 0 220px;
  height: 1024px;
  box-shadow:
    0px 2px 4px -2px rgba(0, 0, 0, 0.1),
    0px 4px 6px -1px rgba(0, 0, 0, 0.1);
  background: linear-gradient(rgba(0, 0, 0, 0)), rgba(255, 255, 255, 1);
}

.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.header {
  width: 100%;
  height: 66px;
  box-shadow: 0px 1px 2px 0px rgba(0, 0, 0, 0.05);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 24px;
  background: linear-gradient(rgba(0, 0, 0, 0)), rgba(255, 255, 255, 1);
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 24px;
  gap: 10px;
  min-height: 976px;
}
</style>
