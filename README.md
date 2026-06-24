# AI Frontend Profile Site

一个面向 HR、技术面试官和潜在协作方的 AI 前端工程师个人简介网站。项目用单页作品集的方式展示职业定位、AI 应用工程经验、项目重难点、个人优势和联系入口。

页面表达以“真实、克制、可判断”为原则：不做夸张履历包装，而是让访问者快速理解候选人的技术方向、交付风格和项目价值。

## 项目定位

本项目用于展示一名全栈倾向前端的 AI 前端工程师。核心信息包括：

- 职业方向：AI 前端工程师，全栈倾向前端。
- 技术主线：前端、Node、接口衔接与 AI 应用闭环。
- 经验表达：关注 AI 会话、SSE 流式输出、后台管理平台重构、PDF 预览与下载链路。
- 交付风格：重视真实业务落地、交互稳定性、页面完成度和长期维护体验。

## 当前实现

当前版本是基于 `Vite` + `React` 的单页应用，入口为 `src/main.jsx`，样式集中在 `src/styles.css`。

主要页面区块：

- `Hero`：淡紫光雾与点阵首屏、鼠标跟随点亮效果、真实身份定位和联系入口。
- `Profile`：个人简介、教育背景、当前公司和经验指标。
- `Experience`：工作经历与职责概览。
- `Projects`：基于 `resume.html` 填充的真实项目重难点，包括物联网管理平台、产品展示与管理平台。
- `Skills`：前端基础、Vue、工程化、API Integration、AI Application、PDF Preview 等能力项。
- `Contact`：邮箱、电话和 HTML 简历入口。

## 技术栈

- `Vite`：本地开发、构建和预览。
- `React`：页面组件实现。
- `React DOM`：应用挂载。
- `lucide-react`：按钮和页面中的图标。
- Canvas：首屏点阵背景与鼠标跟随点亮效果。
- 原生 CSS：淡紫主色、深色背景、响应式布局、视觉样式和交互动效。

## 快速开始

安装依赖：

```bash
npm install
```

启动本地开发服务：

```bash
npm run dev
```

构建生产产物：

```bash
npm run build
```

预览构建结果：

```bash
npm run preview
```

默认开发命令会通过 `vite --host 0.0.0.0` 启动，便于在局域网或容器环境中访问。

## 目录结构

```text
.
├── index.html                    # Vite 应用入口 HTML
├── package.json                  # npm 脚本与依赖声明
├── package-lock.json             # 依赖锁定文件
├── vite.config.js                # Vite 配置
├── src
│   ├── main.jsx                  # React 页面组件与内容数据
│   └── styles.css                # 全站样式、主题变量和响应式规则
├── website-requirement-design.md # 网站需求设计说明
├── personal-knowledge-base.md    # 个人公开信息知识库
├── figma-prototype-brief.md      # Figma 原型说明
└── resume.html                   # 独立简历 HTML 文件
```

构建后会生成 `dist/` 目录。`node_modules/` 与 `dist/` 属于生成或依赖目录，通常不需要手动维护。

## 内容维护说明

当前页面内容直接写在 `src/main.jsx` 中：

- `profile`：姓名、岗位、首屏文案、电话、邮箱和所在地。
- `experience`：工作经历。
- `projects`：精选项目方向与技术标签。
- `skills`：技术能力说明。
- `DotField`：首屏 Canvas 点阵背景组件。

后续如果内容继续增加，建议将个人信息、项目案例、技能标签和联系方式抽离为独立配置文件，例如 `src/profile.js`，避免组件文件承担过多内容维护职责。

## 资产替换说明

当前页面中仍有若干占位资源或待替换信息：

- 简历入口当前指向 `/resume.html`，如需 PDF 下载可后续补充 `public/assets/resume.pdf`。
- 联系邮箱和电话已根据 `resume.html` 填充。
- 首屏已移除远程视频，改为本地 Canvas 点阵背景。
- 页面当前没有使用个人照片，如需展示可后续加入公开头像或半身照。

正式发布前如需 PDF 简历、头像或微信二维码，建议在 `public/assets/` 下补充真实公开素材，并同步更新 `src/main.jsx` 中的路径。

## 设计方向

项目视觉方向参考 `website-requirement-design.md` 与 `figma-prototype-brief.md`：

- 中文为主，英文作为角色、章节标题和技术标签点缀。
- 整体以淡紫色为主，使用光雾微动和点阵光效作为首屏记忆点。
- 字号层级以桌面端 `h1` 64px 为基准，控制章节标题、项目标题和正文比例。
- 使用编辑感排版、细线、编号、留白和技术标签组织真实履历内容。
- 桌面端突出沉浸式首屏和项目阅读密度，移动端保持单栏阅读顺序和 CTA 可点击性。

## 发布前检查

发布前建议确认：

- 已替换真实简历、联系方式、照片和必要公开资产。
- 不包含未经确认的学历、公司、项目指标或私人信息。
- `npm run build` 可以正常通过。
- 桌面端与移动端没有文字溢出、元素重叠或按钮不可点击问题。
- 外部视频、图片和字体资源在目标部署环境中可以正常访问。

## 相关文档

- `website-requirement-design.md`：网站需求、内容边界和验收标准。
- `personal-knowledge-base.md`：公开职业信息与对外介绍口径。
- `figma-prototype-brief.md`：Figma 原型结构与视觉方向。
- `resume.html`：独立简历页面，可作为简历内容参考。
