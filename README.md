# Treadlane Footwear Export — 外贸鞋类独立站（网页设计作业）

面向海外批发采购商与买手店的外贸鞋类独立站，整体版式、配色与功能架构参考外贸标杆独立站 `www.xuatong.com`，并基于 `球鞋货源清单_NB系列.csv` 整理导入全部 **981 个鞋款**。

## 快速打开预览

1. **直接双击打开（免服务器）**：在 Finder 中双击打开 `index.html` 即可在浏览器中完整浏览所有页面、搜索 981 个鞋款、切换多语言、查看细节图并生成外贸询盘单。
2. **本地网页服务器预览（可选）**：
   ```bash
   python3 -m http.server 8770 --directory /Users/zhengguanxiao/Documents/treadlane-footwear-site
   ```
   然后访问 `http://127.0.0.1:8770/index.html`。

## 目录结构

- `index.html`：网站首页（Hero 3 场景切换、三大采购优势、1+3 产品矩阵、8 款热销直选、4 步工厂工艺交互展示、OEM 定制包装介绍、FAQ 折叠问答、底部快速询盘表单）
- `catalog.html`：完整 981 款外贸鞋类目录（支持实时搜索、高级筛选面板、14 个系列快捷标签、网格/列表视图切换、分页、一键加入报价单）
- `product.html`：单品详情页（多角度高清图切换、EU 36–46.5 尺码点选、WhatsApp 实时询价专席卡片、完整参数表、同系列关联推荐）
- `factory.html`：生产工厂与 AQL 2.5 质检展示页
- `oem.html`：OEM 定制鞋盒与外贸出口装箱规格页
- `guides.html`：外贸采购指南与 EU/US/UK/CM 尺码对照表
- `quote.html`：外贸询盘单（RFQ）生成页，自动带入已选鞋款并支持一键复制、WhatsApp 与邮件发送
- `styles/main.css`：桌面端与移动端响应式样式表（深墨绿 `#102b2e`、暖米白 `#f8f7f2`、赤陶红 `#b44427`）
- `data/catalog.js`：由 CSV 清洗并脱敏生成的 981 条鞋款外贸数据（含本地系列兜底图）
- `scripts/app.js`、`scripts/catalog.js`、`scripts/detail.js`：前端交互与报价单缓存脚本
- `assets/`：本地生成的工厂/质检/仓储/OEM 实景配图及下载的 37 张代表性鞋款本地照片
