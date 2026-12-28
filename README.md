# 黄贤明 Coco 个人站

静态 HTML 站点，域名为 https://imcoco.cc/ 。无需构建。在项目目录运行 `python -m http.server 8000 --bind 127.0.0.1` 后访问 http://127.0.0.1:8000/ 。直接双击 HTML 时，部分浏览器会打开图片而非下载。

## 内容维护

- 修改电话时同步更新 index.html 中的显示号码、tel 链接和 coco.vcf。通讯录文件使用 UTF-8 与 CRLF 换行。
- 原名片 images/coco.jpg 保留供下载。更换微信或公众号二维码后需用微信实测，公众号确认有效后再移除首页的待核验提示。
- 新文章可参照 education.html，更新标题、摘要、canonical 和 Open Graph 标签，并在首页与 sitemap.xml 添加链接。
- 上线前核对职业、服务范围、地址、号码和品牌使用授权。上线后检查 HTTPS、分享预览和手机通讯录导入。

## 可选访问统计

site.js 内的 websiteId 留空时不请求 Umami。若启用 Umami Cloud，请先更新首页隐私说明，按适用要求落实同意机制，再填入该站点的公开网站 ID。不要填写 API 密钥。浏览器发出 DNT 或 GPC 信号时脚本不会加载。

可按页面查看阅读量，按 data-event 查看文章、电话、复制、二维码、地图和下载入口的点击次数。点击无法证明已接通、添加好友或完成咨询。
