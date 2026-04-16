<template>
  <div class="stats-container">
    <!-- 卡片 1: 在册人数 -->
    <div class="stat-card">
      <div class="card-content">
        <div class="info-section">
          <div class="label">在册人数</div>
          <div class="value">1,256</div>
          <div class="trend positive">
            <el-icon class="trend-icon"><CaretTop /></el-icon>
            <span>较上月 +28 人</span>
          </div>
        </div>
        <div class="icon-section">
          <i class="fe-icon-div-6"></i>
        </div>
      </div>
    </div>

    <!-- 卡片 2: 本月薪酬总额 -->
    <div class="stat-card">
      <div class="card-content">
        <div class="info-section">
          <div class="label">本月薪酬总额</div>
          <div class="value">¥ 3,245,678</div>
          <div class="sub-text">统计月份：2023-10</div>
        </div>
        <div class="icon-section">
          <i class="fe-icon-div-10"></i>
        </div>
      </div>
    </div>

    <!-- 卡片 3: 已发放人数 -->
    <div class="stat-card">
      <div class="card-content">
        <div class="info-section">
          <div class="label">已发放人数</div>
          <div class="value">1,024 / 1,256</div>
          <el-progress :percentage="81" :show-text="false" :stroke-width="8" color="#22c55e" />
        </div>
        <div class="icon-section">
          <i class="fe-icon-div-16"></i>
        </div>
      </div>
    </div>

    <!-- 卡片 4: 组织分布概览 -->
    <div class="stat-card">
      <div class="card-content">
        <div class="info-section">
          <div class="label">组织分布概览</div>
          <div class="mini-chart">
            <div class="chart-ring"></div>
          </div>
        </div>
        <div class="icon-section">
          <i class="fe-icon-div-21"></i>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { CaretTop } from '@element-plus/icons-vue'
</script>

<style lang="scss" scoped>
.stats-container {
  display: flex;
  gap: 20px;
  width: 100%;
  padding: 0;
  box-sizing: border-box;
}

.stat-card {
  flex: 1;
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0px 1px 2px -1px rgba(0, 0, 0, 0.1), 0px 1px 3px 0px rgba(0, 0, 0, 0.1);
  min-width: 0;
}

.card-content {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  width: 100%;
}

.info-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
}

.label {
  color: #6b7280;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
}

.value {
  color: #000000;
  font-family: "Roboto", sans-serif;
  font-size: 30px;
  line-height: 36px;
  font-weight: 700;
  white-space: nowrap;
}

.trend {
  display: flex;
  align-items: center;
  gap: 4px;

  &.positive {
    color: #22c55e;
  }

  .trend-icon {
    font-size: 14px;
  }

  span {
    font-family: "Roboto", sans-serif;
    font-size: 14px;
    line-height: 20px;
    font-weight: 400;
  }
}

.sub-text {
  color: #6b7280;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  line-height: 20px;
  font-weight: 400;
}

.mini-chart {
  margin-top: 8px;

  .chart-ring {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: conic-gradient(
      #3b82f6 0deg 120deg,
      #8b5cf6 120deg 200deg,
      #ec4899 200deg 260deg,
      #f59e0b 260deg 300deg,
      #10b981 300deg 360deg
    );
    position: relative;

    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 50px;
      height: 50px;
      background: #ffffff;
      border-radius: 50%;
    }
  }
}

.icon-section {
  flex-shrink: 0;

  i {
    font-size: 48px;
    color: #0052d9;
  }
}

:deep(.el-progress) {
  width: 100%;

  .el-progress-bar__outer {
    background-color: #e5e7eb;
  }
}
</style>
