# Lost Of World - 葡萄牙装修改造官网

> 简约风格响应式网站，参考 Apple 设计语言

## 快速部署（GitHub Pages）

### 步骤 1：安装 Git
1. 下载 Git for Windows：https://git-scm.com/download/win
2. 双击安装，全部默认选项即可
3. 安装完成后**重启终端**（关闭当前窗口重新打开）

### 步骤 2：创建 GitHub 仓库
1. 登录 GitHub：https://github.com/signup （没有账号先注册）
2. 点击右上角 **+** → **New repository**
3. 填写：
   - Repository name: `lost-of-world` （或其他名字）
   - 选择 **Public**（必须是 Public 才能用 Pages）
   - **不要**勾选 Initialize with README
4. 点击 **Create repository**

### 步骤 3：上传代码
1. 安装完 Git 后，右键点击 `lost-of-world-website` 文件夹
2. 选择 **"Git Bash Here"**
3. 依次运行以下命令：

```bash
# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit: Lost Of World website"

# 连接到 GitHub 仓库（替换 YOUR_USERNAME 和你的仓库名）
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/lost-of-world.git
git push -u origin main
```

### 步骤 4：开启 GitHub Pages
1. 进入你的 GitHub 仓库页面
2. 点击 **Settings** → 左侧 **Pages**
3. **Branch** 选择 `main`，文件夹选 `/ (root)`
4. 点击 **Save**
5. 等待 1-2 分钟，你的网站就上線了！

页面会显示类似这样的地址：
```
https://YOUR_USERNAME.github.io/lost-of-world/
```

---

## 项目结构

```
lost-of-world-website/
├── index.html       # 主页面
├── css/
│   └── style.css    # 样式与动画
└── js/
    └── main.js      # 交互与动画逻辑
```

## 功能特性

- 🎨 Apple 风格简约设计
- ✨ 自定义鼠标光标 + 磁性按钮
- 📱 完全响应式（手机/平板/桌面）
- 🎬 滚动显示动画
- 📊 数字计数器动画
- 🃏 3D 卡片倾斜效果
- 🎠 客户评价轮播
- 🌊 视差滚动效果
- 🍔 移动端汉堡菜单

## 自定义内容

- 图片：修改 `main.js` 中的 Unsplash 链接为你自己的图片
- 联系方式：修改 `index.html` 中的地址/电话/邮箱
- 颜色主题：修改 `css/style.css` 中的 `--accent` 变量

---

© 2026 Lost Of World
