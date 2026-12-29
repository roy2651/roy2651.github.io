---
title: Element Plus 按钮和消息提示
date: '2022-10-27'
category: 前端
tag: Element Plus
---

# Element-Plus 代码测试

## 基本用法

<div>
  <el-button type="primary" @click="alert">按钮</el-button>
</div>

<script lang="ts" setup>
import { ElButton, ElMessage } from 'element-plus'
import 'element-plus/es/components/button/style/css'
import 'element-plus/es/components/message/style/css'
import 'element-plus/theme-chalk/dark/css-vars.css'

function alert() {
  ElMessage('this is a message.')
}
</script>

## 代码示例

```html
<div>
  <el-button type="primary" @click="alert">按钮</el-button>
</div>

<script lang="ts" setup>
  import { ElButton, ElMessage } from 'element-plus'
  import 'element-plus/es/components/button/style/css'
  import 'element-plus/es/components/message/style/css'

  function alert() {
    ElMessage('this is a message.')
  }
</script>
```
