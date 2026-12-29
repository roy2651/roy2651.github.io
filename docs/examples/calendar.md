---
title: Element Plus 日历组件的基本用法
date: '2022-11-16'
category: 前端
tag: Element Plus
---

# Element 的日历组件

## 基础用法

设置 `value` 来指定当前显示的月份。 如果 `value` 未指定，则显示当月。

<div class="calendar-demo">
  <ClientOnly>
    <el-config-provider :locale="zhCn">
      <el-calendar v-model="value" />
    </el-config-provider>
  </ClientOnly>
</div>

<script lang="ts" setup>
import { ref } from 'vue'
import { ElCalendar, ElConfigProvider } from 'element-plus'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
import 'element-plus/es/components/calendar/style/css'
import 'element-plus/theme-chalk/dark/css-vars.css'
const value = ref(new Date())
</script>

<style>
.calendar-demo .el-calendar__header { flex-wrap: wrap; gap: 10px; }
/* Keep the article's scrollable Markdown table styles out of this calendar. */
.calendar-demo .el-calendar-table { display: table; width: 100%; margin: 0; }
.calendar-demo .el-calendar-table tr { border: 0; }
.calendar-demo .el-calendar-table tr:nth-child(even),
.calendar-demo .el-calendar-table th { background: transparent; }
.calendar-demo .el-calendar-table th { border: 0; text-align: center; }
.calendar-demo .el-calendar-table td { padding: 0; text-align: center; }
.calendar-demo .el-calendar-day { height: clamp(40px, 10vw, 80px); white-space: nowrap; }
@media (max-width: 530px) {
  .calendar-demo .el-calendar__body { padding: 8px; }
  .calendar-demo .el-calendar-table .el-calendar-day { padding: 4px; }
}
</style>

## 源码
```html
    <div>
        <el-calendar v-model="value"/>
    </div>

    <script lang="ts" setup>
        import { ElCalendar } from 'element-plus'
        import 'element-plus/es/components/calendar/style/css'
        import { ref } from 'vue'
        const value = ref(new Date())
    </script>
```
