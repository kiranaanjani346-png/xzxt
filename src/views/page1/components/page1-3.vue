<template>
  <div class="dashboard-container">
    <!-- 顶部区域 -->
    <page1-3-1 class="top-section"></page1-3-1>

    <!-- 中间区域：包含常用功能和组织人员结构 -->
    <div class="middle-section">
      <!-- 左侧：常用功能 -->
      <div class="card common-functions">
        <h3 class="card-title">常用功能</h3>
        <page1-3-2 class="function-content"></page1-3-2>
      </div>

      <!-- 右侧：组织人员结构 -->
      <div class="card org-structure">
        <h3 class="card-title">组织人员结构</h3>
        <div class="chart-wrapper">
          <page1-3-3 class="chart-content"></page1-3-3>
        </div>
      </div>
    </div>

    <!-- 底部区域 -->
    <page1-3-4 class="bottom-section"></page1-3-4>
  </div>
</template>

<script setup>
import Page131 from "./page1-3-1.vue";
import Page132 from "./page1-3-2.vue";
import Page133 from "./page1-3-3.vue";
import Page134 from "./page1-3-4.vue";
</script>

<style lang="scss" scoped>
.dashboard-container {
  display: flex;
  flex-direction: column;
  gap: 20px; /* 统一间距 */
  padding: 24px;
  width: 100%;
  box-sizing: border-box;
  background: transparent;

  .top-section {
    width: 100%;
    height: 156px;
  }

  .middle-section {
    display: flex;
    gap: 20px;
    width: 100%;
    height: 392px;

    .card {
      flex: 1;
      background: #ffffff;
      border-radius: 12px;
      box-shadow:
        0px 1px 2px -1px rgba(0, 0, 0, 0.1),
        0px 1px 3px 0px rgba(0, 0, 0, 0.1);
      padding: 24px;
      display: flex;
      flex-direction: column;
      overflow: hidden;

      .card-title {
        margin: 0 0 16px 0;
        height: 28px;
        line-height: 28px;
        font-size: 18px;
        font-weight: 600;
        color: #000000;
        font-family: "Roboto", sans-serif;
        white-space: nowrap;
      }
    }

    .common-functions {
      // 左侧占据约 2/3 宽度 (773.33 / 1172 ≈ 0.66)
      flex: 2;
      min-width: 0; /* 防止flex子项溢出 */

      .function-content {
        flex: 1;
        width: 100%;
      }
    }

    .org-structure {
      // 右侧占据约 1/3 宽度
      flex: 1;
      min-width: 0;

      .chart-wrapper {
        flex: 1;
        width: 100%;
        position: relative;

        .chart-content {
          width: 100%;
          height: 100%;
        }
      }
    }
  }

  .bottom-section {
    width: 100%;
    height: 332px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow:
      0px 1px 2px -1px rgba(0, 0, 0, 0.1),
      0px 1px 3px 0px rgba(0, 0, 0, 0.1);
    padding: 24px;
    box-sizing: border-box;
  }
}
</style>
