<template>
  <div class="page-container">
    <div class="layout-wrapper">
      <!-- 侧边栏区域 -->
      <Page11 class="sidebar" />

      <!-- 主内容区域 -->
      <div class="main-content">
        <!-- 头部区域 -->
        <Page12 class="header" />

        <!-- 薪酬管理内容区域 -->
        <div class="content">
          <div class="salary-container">
            <!-- 搜索区域 -->
            <div class="search-section">
              <el-form :inline="true" :model="searchForm" class="search-form">
                <el-form-item label="手机号码">
                  <el-input v-model="searchForm.phone" placeholder="请输入手机号码" clearable />
                </el-form-item>
                <el-form-item label="姓名">
                  <el-input v-model="searchForm.name" placeholder="请输入姓名" clearable />
                </el-form-item>
                <el-form-item label="区域">
                  <el-select v-model="searchForm.area" placeholder="请选择区域" clearable style="width: 200px">
                    <el-option label="鹰潭" value="鹰潭" />
                    <el-option label="月湖" value="月湖" />
                    <el-option label="贵溪" value="贵溪" />
                    <el-option label="余江" value="余江" />
                    <el-option label="龙虎山" value="龙虎山" />
                  </el-select>
                </el-form-item>
                <el-form-item>
                  <el-button type="primary" @click="handleSearch">搜索</el-button>
                  <el-button @click="handleReset">重置</el-button>
                </el-form-item>
              </el-form>
            </div>

            <!-- 表格区域 -->
            <div class="table-section">
              <el-table :data="tableData" border stripe style="width: 100%" height="calc(100vh - 250px)" v-loading="loading">
                <el-table-column prop="yearMonth" label="年月份" width="100" fixed />
                <el-table-column prop="phone" label="手机号码" width="120" fixed />
                <el-table-column prop="area" label="区域" width="100" />
                <el-table-column prop="salesDept" label="营业部" width="120" />
                <el-table-column prop="store" label="厅店" width="120" />
                <el-table-column prop="line" label="条线" width="100" />
                <el-table-column prop="position" label="岗位" width="120" />
                <el-table-column prop="name" label="姓名" width="100" />
                <el-table-column prop="employmentType" label="用工性质" width="100" />
                <el-table-column prop="salary" label="工资" width="100" align="right" />
                <el-table-column prop="allowance" label="云改数转津贴及福利" width="150" align="right" />
                <el-table-column prop="performance" label="绩效" width="100" align="right" />
                <el-table-column prop="performanceCommission" label="绩效清算收入提成" width="150" align="right" />
                <el-table-column prop="reportReward" label="报告奖励" width="100" align="right" />
                <el-table-column prop="hrReward" label="人力奖励" width="100" align="right" />
                <el-table-column prop="fourExpenses" label="四小费用" width="100" align="right" />
                <el-table-column prop="transportFee" label="交通费" width="100" align="right" />
                <el-table-column prop="communicationFee" label="通信费" width="100" align="right" />
                <el-table-column prop="insuranceDeduction" label="老板出保险扣除半绩效" width="180" align="right" />
                <el-table-column prop="negativeAmount" label="负数录正开票金额" width="150" align="right" />
                <el-table-column prop="personalInsurance" label="个人保险" width="100" align="right" />
                <el-table-column prop="companyInsurance" label="单位保险" width="100" align="right" />
                <el-table-column prop="tax" label="税费" width="100" align="right" />
                <el-table-column prop="contractTotal" label="合约应发保底增补合计(合约)" width="200" align="right" />
                <el-table-column prop="quickPay" label="快付" width="100" align="right" />
                <el-table-column prop="totalPaid" label="累计实发" width="120" align="right" fixed="right" />
              </el-table>

              <!-- 分页 -->
              <div class="pagination-section">
                <el-pagination
                  v-model:current-page="currentPage"
                  v-model:page-size="pageSize"
                  :page-sizes="[10, 20, 50, 100]"
                  :total="total"
                  layout="total, sizes, prev, pager, next, jumper"
                  @size-change="handleSizeChange"
                  @current-change="handleCurrentChange"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from "vue";
import { ElMessage } from "element-plus";
import Page11 from "../page1/components/page1-1.vue";
import Page12 from "../page1/components/page1-2.vue";

// 搜索表单
const searchForm = reactive({
  phone: "",
  name: "",
  area: "",
});

// 分页
const currentPage = ref(1);
const pageSize = ref(20);
const total = ref(0);

// 表格数据
const tableData = ref([]);

// 加载状态
const loading = ref(false);

// 获取薪酬列表
const getSalaryList = async () => {
  loading.value = true;
  try {
    const params = {
      phone: searchForm.phone,
      name: searchForm.name,
      area: searchForm.area,
      pageNum: currentPage.value,
      pageSize: pageSize.value,
    };

    const response = await fetch(`http://localhost:8080/api/salary/list?${new URLSearchParams(params)}`);
    const result = await response.json();

    if (result.code === 200) {
      tableData.value = result.data.records;
      total.value = result.data.total;
    } else {
      ElMessage.error(result.message || "查询失败");
    }
  } catch (error) {
    console.error("查询失败：", error);
    ElMessage.error("网络请求失败，请检查后端服务是否启动");
  } finally {
    loading.value = false;
  }
};

// 搜索
const handleSearch = () => {
  currentPage.value = 1;
  getSalaryList();
};

// 重置
const handleReset = () => {
  searchForm.phone = "";
  searchForm.name = "";
  searchForm.area = "";
  currentPage.value = 1;
  getSalaryList();
};

// 分页处理
const handleSizeChange = (val) => {
  pageSize.value = val;
  currentPage.value = 1;
  getSalaryList();
};

const handleCurrentChange = (val) => {
  currentPage.value = val;
  getSalaryList();
};

// 页面加载时获取数据
onMounted(() => {
  getSalaryList();
});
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
  min-height: 100vh;
}

.sidebar {
  flex: 0 0 220px;
  height: 100vh;
  box-shadow:
    0px 2px 4px -2px rgba(0, 0, 0, 0.1),
    0px 4px 6px -1px rgba(0, 0, 0, 0.1);
  background: #ffffff;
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
  background: #ffffff;
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 24px;
  overflow: auto;
}

.salary-container {
  background: #ffffff;
  border-radius: 12px;
  padding: 24px;
  box-shadow: 0px 1px 2px -1px rgba(0, 0, 0, 0.1), 0px 1px 3px 0px rgba(0, 0, 0, 0.1);
}

.search-section {
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e5e7eb;
}

.search-form {
  :deep(.el-form-item) {
    margin-bottom: 16px;
  }

  :deep(.el-input) {
    width: 200px;
  }
}

.table-section {
  :deep(.el-table) {
    font-size: 14px;

    th {
      background-color: #f9fafb;
      color: #374151;
      font-weight: 600;
    }

    td {
      color: #6b7280;
    }
  }
}

.pagination-section {
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;
}
</style>
