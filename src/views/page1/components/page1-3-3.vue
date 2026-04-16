<template>
  <div class="chart-container">
    <div class="chart-wrapper">
      <svg viewBox="0 0 200 200" class="pie-chart">
        <circle
          v-for="(segment, index) in segments"
          :key="index"
          cx="100"
          cy="100"
          r="70"
          fill="none"
          :stroke="segment.color"
          :stroke-width="40"
          :stroke-dasharray="`${segment.percentage * 4.4} 440`"
          :stroke-dashoffset="segment.offset"
          transform="rotate(-90 100 100)"
        />
      </svg>
    </div>
    <div class="legend">
      <div
        v-for="(item, index) in legendItems"
        :key="index"
        class="legend-item"
      >
        <span class="legend-dot" :style="{ backgroundColor: item.color }"></span>
        <span class="legend-label">{{ item.label }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";

// 数据配置
const data = ref([
  { label: "技术部", value: 35, color: "#3b82f6" },
  { label: "销售部", value: 25, color: "#10b981" },
  { label: "市场部", value: 15, color: "#f59e0b" },
  { label: "人事部", value: 12, color: "#8b5cf6" },
  { label: "财务部", value: 8, color: "#ec4899" },
  { label: "其他", value: 5, color: "#6b7280" },
]);

// 计算总值
const total = computed(() => data.value.reduce((sum, item) => sum + item.value, 0));

// 计算每个扇形的偏移量
const segments = computed(() => {
  let currentOffset = 0;
  return data.value.map((item) => {
    const percentage = (item.value / total.value) * 100;
    const segment = {
      color: item.color,
      percentage: percentage,
      offset: -currentOffset * 4.4,
    };
    currentOffset += percentage;
    return segment;
  });
});

// 图例数据
const legendItems = computed(() => data.value);
</script>

<style lang="scss" scoped>
.chart-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  padding: 20px 0;
}

.chart-wrapper {
  width: 200px;
  height: 200px;
  position: relative;
}

.pie-chart {
  width: 100%;
  height: 100%;
}

.legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  max-width: 100%;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #6b7280;
}

.legend-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}

.legend-label {
  white-space: nowrap;
  font-family: "Roboto", sans-serif;
  font-weight: 400;
  line-height: 16px;
}
</style>
