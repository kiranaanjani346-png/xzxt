<template>
  <div class="announcement-container">
    <div class="header">
      <h3 class="title">系统公告</h3>
      <el-link type="primary" :underline="false" class="more-link">更多 &gt;</el-link>
    </div>

    <div class="announcement-list">
      <div
        v-for="(item, index) in announcements"
        :key="index"
        class="announcement-item"
        :class="`type-${item.type}`"
      >
        <div class="item-header">
          <span class="tag">{{ item.tag }}</span>
          <span class="date">{{ item.date }}</span>
        </div>
        <div class="item-content">
          {{ item.content }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const announcements = ref([
  {
    tag: "紧急",
    date: "2023-10-15",
    content: "本月薪酬核算截止时间调整通知",
    type: "urgent",
  },
  {
    tag: "通知",
    date: "2023-10-10",
    content: "系统将于10月20日凌晨进行维护升级",
    type: "notice",
  },
  {
    tag: "更新",
    date: "2023-10-05",
    content: "薪酬管理系统新增批量导入功能",
    type: "update",
  },
]);
</script>

<style lang="scss" scoped>
.announcement-container {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;

  .title {
    margin: 0;
    font-size: 18px;
    font-weight: 600;
    color: #000000;
    line-height: 28px;
    font-family: "Roboto", sans-serif;
  }

  .more-link {
    font-size: 14px;
    font-weight: 400;
  }
}

.announcement-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
}

.announcement-item {
  display: flex;
  flex-direction: column;
  padding: 16px;
  border-radius: 12px;
  border-left-width: 4px;
  border-left-style: solid;
  background-color: #f9fafb;
  transition: all 0.3s ease;
  cursor: pointer;

  &:hover {
    transform: translateX(4px);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }

  &.type-urgent {
    background-color: #fef2f2;
    border-left-color: #ef4444;

    .tag {
      color: #ef4444;
      background-color: rgba(239, 68, 68, 0.1);
    }
  }

  &.type-notice {
    background-color: #eff6ff;
    border-left-color: #3b82f6;

    .tag {
      color: #3b82f6;
      background-color: rgba(59, 130, 246, 0.1);
    }
  }

  &.type-update {
    background-color: #f0fdf4;
    border-left-color: #22c55e;

    .tag {
      color: #22c55e;
      background-color: rgba(34, 197, 94, 0.1);
    }
  }

  .item-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;

    .tag {
      font-size: 12px;
      font-weight: 500;
      line-height: 16px;
      padding: 2px 8px;
      border-radius: 4px;
      font-family: "Roboto", sans-serif;
    }

    .date {
      font-size: 14px;
      color: #6b7280;
      line-height: 20px;
      font-family: "Roboto", sans-serif;
      font-weight: 400;
    }
  }

  .item-content {
    font-size: 16px;
    font-weight: 500;
    color: #000000;
    line-height: 24px;
    font-family: "Roboto", sans-serif;
  }
}
</style>
