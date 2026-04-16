<template>
  <div class="dashboard-grid">
    <div
      v-for="(item, index) in menuItems"
      :key="index"
      class="menu-card"
      :class="{ 'has-badge': item.badge }"
    >
      <div class="card-header">
        <div class="icon-wrapper">
          <img
            v-if="item.iconType === 'image'"
            :src="getImageUrl('pen-78.svg')"
            class="custom-icon"
            alt="icon"
          />
          <i v-else :class="item.iconClass" class="fe-icon" />
        </div>
        <el-badge
          v-if="item.badge"
          :value="item.badge"
          class="card-badge"
          type="danger"
        />
      </div>

      <div class="card-content">
        <div class="title">{{ item.title }}</div>
        <div class="description">{{ item.description }}</div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

// 动态导入图片资源
const getImageUrl = (filename) => {
  // 假设图片存放在 /src/assets/dashboard/ 目录下
  // 实际使用时请根据项目结构调整路径
  try {
    return new URL(`../assets/dashboard/${filename}`, import.meta.url).href;
  } catch (e) {
    console.warn(`[Image Warning] 找不到图片：${filename}`);
    return "";
  }
};

// 菜单数据配置
const menuItems = ref([
  {
    title: "薪酬查询",
    description: "查询薪酬记录",
    iconType: "image",
    badge: null,
  },
  {
    title: "批量导入",
    description: "Excel 批量导入",
    iconType: "class",
    iconClass: "fe-icon-div-28",
    badge: null,
  },
  {
    title: "人员新增",
    description: "添加新员工",
    iconType: "class",
    iconClass: "fe-icon-div-30",
    badge: null,
  },
  {
    title: "导出报表",
    description: "导出薪酬数据",
    iconType: "class",
    iconClass: "fe-icon-div-32",
    badge: null,
  },
  {
    title: "审核中心",
    description: "待审核薪酬",
    iconType: "class",
    iconClass: "fe-icon-div-34",
    badge: "5",
  },
  {
    title: "合同预警",
    description: "即将到期合同",
    iconType: "class",
    iconClass: "fe-icon-div-37",
    badge: "12",
  },
]);
</script>

<style lang="scss" scoped>
.dashboard-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding: 0;
  width: 100%;
}

.menu-card {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: 20px;
  background: #ffffff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    transform: translateY(-2px);
    border-color: #d1d5db;
  }
}

.card-header {
  position: relative;
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}

.icon-wrapper {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  background: rgba(0, 82, 217, 0.1);
}

.custom-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
}

.fe-icon {
  font-size: 24px;
  color: #0052d9;
}

.card-badge {
  position: absolute;
  top: -5px;
  right: 0;
  :deep(.el-badge__content) {
    border: none;
    background-color: #ef4444;
    height: 20px;
    line-height: 20px;
    min-width: 20px;
    padding: 0 4px;
    border-radius: 10px;
    font-size: 12px;
  }
}

.card-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.title {
  font-family: "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  color: #000000;
}

.description {
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
  color: #6b7280;
}
</style>
