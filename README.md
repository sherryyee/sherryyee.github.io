# 陶小旖 | Xiaoyi Tao — 个人学术主页

🌐 **在线访问 / Live Site**: [https://sherryyee.github.io](https://sherryyee.github.io)

本仓库用于托管 **陶小旖（Xiaoyi Tao）** 的个人学术主页，基于 [Academic Pages](https://academicpages.github.io/) 模板与 Jekyll 构建，并通过 GitHub Pages 发布。

This repository hosts the personal academic homepage of **Xiaoyi Tao (陶小旖)**, built with the [Academic Pages](https://academicpages.github.io/) template and Jekyll, and deployed via GitHub Pages.

---

## 简介 / About

- **职务 / Position**：天津商业大学讲师；天津大学网络与云计算实验室（TANKLab）合作导师；天津市先进网络技术与应用重点实验室兼职研究员
  Lecturer at Tianjin University of Commerce; Co-advisor at TANKLab, Tianjin University; Part-time Researcher at Tianjin Key Laboratory of Advanced Networking Technology and Application.
- **研究方向 / Research Interests**：
  - 边缘计算与智能网络 / Edge Computing & Intelligent Networking
  - 物联网智能感知 / IoT Intelligent Sensing
  - 医疗人工智能 / Medical Artificial Intelligence
  - 计算机视觉 / Computer Vision
- **联系方式 / Contact**：`taoxiaoyi2011@gmail.com` · [ORCID](https://orcid.org/0000-0001-5374-2196)

---

## 仓库结构 / Repository Structure

- [`_config.yml`](_config.yml) — 站点全局配置与中英文个人基本信息 / Site-wide configuration & bilingual author profile
- [`_pages/about.md`](_pages/about.md) — 中英文个人主页正文（简介、研究方向、科研项目、论文、专利、奖励与学术服务）/ Bilingual homepage content
- [`_pages/projects.md`](_pages/projects.md) & [`_data/projects.yml`](_data/projects.yml) — 科研项目专栏与项目数据源 / Research projects page & structured project data
- [`_pages/publications.md`](_pages/publications.md) & [`_pages/cv.md`](_pages/cv.md) — 中英文论文成果与学术履历页面 / Bilingual publications and CV pages
- [`_data/navigation.yml`](_data/navigation.yml) — 中英文导航栏配置 / Bilingual navigation bar settings
- [`assets/js/lang-toggle.js`](assets/js/lang-toggle.js) & [`assets/css/home.css`](assets/css/home.css) — 中英文语言切换脚本与样式 / Bilingual toggle script and styling
- [`_publications/`](_publications/) — 论文条目 / Publications
- [`files/`](files/) & [`images/`](images/) — 静态资源与图片 / Static files and images

---

## 本地预览 / Local Preview

需要安装 Ruby、Bundler 与 Node.js（或使用 Docker）：

```bash
bundle install
bundle exec jekyll serve -l -H localhost
```

或使用 Docker：

```bash
docker compose up
```

启动后访问 `http://localhost:4000` 即可预览。

---

## 许可 / License

站点基于 [Academic Pages](https://github.com/academicpages/academicpages.github.io)（源自 Minimal Mistakes Jekyll Theme）构建，遵循 [LICENSE](LICENSE) 中的 MIT 协议。
