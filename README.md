# 法林导航

法林导航收录法律检索和常用网站，提供律师计算器及文本对比工具。网站使用静态 HTML、CSS 和 JavaScript，直接编辑对应页面即可。

首页位于 `index.html`。律师计算器在 `calculator/`，文本对比工具在 `compare/`。工作日计算使用随站提供的 chinese-days 2.0.0，维护节假日数据时需同步更新此库。

GitHub Pages 从 `main` 分支的根目录发布，推送更新后自动部署。`.nojekyll` 让 Pages 直接发布站点文件。要在本机预览，可在仓库目录运行 `python3 -m http.server 8000`，然后打开 `http://localhost:8000/`。

网站沿用了 BYR-Navi 模板，并针对法律工作场景进行了修改。原模板的 MIT 许可证保存在 [licenses/BYR-Navi.txt](licenses/BYR-Navi.txt)。[BYR-Navi 原项目](https://github.com/BYR-Navi/BYR-Navi)
