<template>
  <div class="page-container">
    <div class="layout-wrapper">
      <!-- 侧边栏区域 -->
      <Page11 class="sidebar" />

      <!-- 主内容区域 -->
      <div class="main-content">
        <!-- 头部区域 -->
        <Page12 class="header" />

        <!-- 薪酬录入内容区域 -->
        <div class="content">
          <div class="import-container">
            <div class="import-header">
              <h2>薪酬数据导入</h2>
              <p class="description">支持导入 Excel 文件（.xlsx 格式），将薪酬数据批量导入到系统</p>
            </div>

            <!-- 上传区域 -->
            <div class="upload-section">
              <el-upload
                ref="uploadRef"
                class="upload-demo"
                drag
                :auto-upload="false"
                :on-change="handleFileChange"
                :limit="1"
                accept=".xlsx"
                :file-list="fileList"
              >
                <el-icon class="el-icon--upload"><upload-filled /></el-icon>
                <div class="el-upload__text">
                  将 Excel 文件拖到此处，或<em>点击上传</em>
                </div>
                <template #tip>
                  <div class="el-upload__tip">
                    只能上传 .xlsx 文件，文件大小不超过 10MB
                  </div>
                </template>
              </el-upload>

              <div class="button-group">
                <el-button type="primary" @click="handleImport" :loading="importing" :disabled="!fileList.length">
                  开始导入
                </el-button>
                <el-button @click="handleClear" :disabled="!fileList.length">清空</el-button>
                <el-button @click="downloadTemplate">下载模板</el-button>
              </div>
            </div>

            <!-- 导入结果 -->
            <div v-if="importResult" class="result-section">
              <el-alert
                :title="importResult.success ? '导入成功' : '导入失败'"
                :type="importResult.success ? 'success' : 'error'"
                :description="importResult.message"
                show-icon
                :closable="false"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { ElMessage } from "element-plus";
import { UploadFilled } from "@element-plus/icons-vue";
import * as XLSX from "xlsx";
import Page11 from "../page1/components/page1-1.vue";
import Page12 from "../page1/components/page1-2.vue";

const uploadRef = ref(null);
const fileList = ref([]);
const importing = ref(false);
const importResult = ref(null);

// 处理文件选择
const handleFileChange = (file) => {
  fileList.value = [file];
  importResult.value = null;
};

// 清空文件
const handleClear = () => {
  fileList.value = [];
  importResult.value = null;
  uploadRef.value?.clearFiles();
};

// 下载模板
const downloadTemplate = () => {
  const template = [
    {
      年月份: "2023-10",
      手机号码: "13800138000",
      区域: "鹰潭",
      营业部: "朝阳营业部",
      厅店: "国贸厅店",
      条线: "政企",
      岗位: "客户经理",
      姓名: "张三",
      用工性质: "正式工",
      工资: 8000,
      云改数转津贴及福利: 1500,
      绩效: 3000,
      绩效清算收入提成: 2000,
      报告奖励: 500,
      人力奖励: 300,
      四小费用: 200,
      交通费: 300,
      通信费: 200,
      老板出保险扣除半绩效: 0,
      负数录正开票金额: 0,
      个人保险: 800,
      单位保险: 1200,
      税费: 450,
      合约应发保底增补合计: 15000,
      快付: 0,
      累计实发: 13550,
    },
  ];

  const ws = XLSX.utils.json_to_sheet(template);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "薪酬数据");
  XLSX.writeFile(wb, "薪酬导入模板.xlsx");
  ElMessage.success("模板下载成功");
};

// 导入数据
const handleImport = async () => {
  if (!fileList.value.length) {
    ElMessage.warning("请先选择文件");
    return;
  }

  importing.value = true;
  importResult.value = null;

  try {
    const file = fileList.value[0].raw;
    const data = await readExcelFile(file);

    if (!data || data.length === 0) {
      throw new Error("Excel 文件中没有数据");
    }

    // 转换数据格式
    const salaryData = data.map((row) => ({
      yearMonth: row["年月份"],
      phone: row["手机号码"],
      area: row["区域"],
      salesDept: row["营业部"],
      store: row["厅店"],
      line: row["条线"],
      position: row["岗位"],
      name: row["姓名"],
      employmentType: row["用工性质"],
      salary: row["工资"],
      allowance: row["云改数转津贴及福利"],
      performance: row["绩效"],
      performanceCommission: row["绩效清算收入提成"],
      reportReward: row["报告奖励"],
      hrReward: row["人力奖励"],
      fourExpenses: row["四小费用"],
      transportFee: row["交通费"],
      communicationFee: row["通信费"],
      insuranceDeduction: row["老板出保险扣除半绩效"],
      negativeAmount: row["负数录正开票金额"],
      personalInsurance: row["个人保险"],
      companyInsurance: row["单位保险"],
      tax: row["税费"],
      contractTotal: row["合约应发保底增补合计"],
      quickPay: row["快付"],
      totalPaid: row["累计实发"],
    }));

    // 发送到后端
    const response = await fetch("http://localhost:8080/api/salary/import", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(salaryData),
    });

    const result = await response.json();

    if (result.code === 200) {
      importResult.value = {
        success: true,
        message: `成功导入 ${salaryData.length} 条数据`,
      };
      ElMessage.success("导入成功");
      handleClear();
    } else {
      throw new Error(result.message || "导入失败");
    }
  } catch (error) {
    console.error("导入失败：", error);
    importResult.value = {
      success: false,
      message: error.message || "导入失败，请检查文件格式",
    };
    ElMessage.error(error.message || "导入失败");
  } finally {
    importing.value = false;
  }
};

// 读取 Excel 文件
const readExcelFile = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(firstSheet);
        resolve(jsonData);
      } catch (error) {
        reject(error);
      }
    };
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};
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

.import-container {
  background: #ffffff;
  border-radius: 12px;
  padding: 32px;
  box-shadow: 0px 1px 2px -1px rgba(0, 0, 0, 0.1), 0px 1px 3px 0px rgba(0, 0, 0, 0.1);
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
}

.import-header {
  margin-bottom: 32px;
  text-align: center;

  h2 {
    font-size: 24px;
    font-weight: 600;
    color: #111827;
    margin-bottom: 8px;
  }

  .description {
    font-size: 14px;
    color: #6b7280;
    line-height: 20px;
  }
}

.upload-section {
  margin-bottom: 24px;

  :deep(.el-upload) {
    width: 100%;
  }

  :deep(.el-upload-dragger) {
    width: 100%;
    padding: 40px;
  }

  :deep(.el-icon--upload) {
    font-size: 48px;
    color: #0052d9;
    margin-bottom: 16px;
  }

  :deep(.el-upload__text) {
    font-size: 14px;
    color: #6b7280;

    em {
      color: #0052d9;
      font-style: normal;
    }
  }

  :deep(.el-upload__tip) {
    margin-top: 8px;
    font-size: 12px;
    color: #9ca3af;
  }
}

.button-group {
  display: flex;
  justify-content: center;
  gap: 12px;
  margin-top: 24px;
}

.result-section {
  margin-top: 24px;

  :deep(.el-alert) {
    border-radius: 8px;
  }

  :deep(.el-alert__description) {
    margin-top: 8px;
    font-size: 14px;
  }
}
</style>