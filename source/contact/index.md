---
title: 联系编辑部
description: 给 black报 投稿、提供线索，或告诉我们哪篇文章需要更正。
comments: false
# 新增编辑时复制一组资料。洛谷可填 UID 或个人主页链接，QQ 请加引号。
# 头像放在 source/img/，avatar 填 /img/文件名；留空时显示名字首字。
# 只填写同意公开的联系方式；留空的字段不会显示在卡片上。
editors:
  - name: 无墨聆述
    role: 总编辑
    avatar: /img/wmlsxzh.webp
    luogu: https://www.luogu.com.cn/user/1761654
    qq: 2590389437
    email:
  - name: BaoTx
    role: 技术编辑
    avatar: /img/BaoTx.jpg
    luogu: https://www.luogu.com.cn/user/344217
    qq: 3568461640
    email:
---

## 投稿与线索

想把机房里的故事写进 black报？可以[在 GitHub 上新建 Issue](https://github.com/black-pap/black-pap.github.io/issues/new/choose) ，选择「投稿与线索」；或者从[编辑列表](#编辑列表)里选一位编辑，直接联系或在洛谷上私信。文字、图片、音频和视频都欢迎，只有一句线索也行。

投稿时，请告诉我们你希望用什么名字署名。如果想投给「树洞」，可以注明**匿名刊登**。

## 纠错与建议

[在 GitHub 上新建 Issue](https://github.com/black-pap/black-pap.github.io/issues/new/choose) 时，请选择「建议与纠错」或「Bug 反馈」。文章纠错请附上原文链接，网站故障请说明操作步骤。

**GitHub 留言是公开的。** 匿名稿件和涉及个人隐私的内容，请私信编辑。

## 编辑列表

<link rel="stylesheet" href="/contact/editors.css">
<div class="editor-cards">
{% for editor in editors %}
  {% set uid = (editor.luogu or '') | string | replace(r/^.*\/user\//, '') | int %}
  <article class="editor-card">
    <header>
      <span class="editor-avatar" aria-hidden="true">
        {{ editor.name | string | first | escape }}
        {% if editor.avatar %}
          <img class="no-lightbox" src="{{ editor.avatar | escape }}" alt="" onerror="this.remove()">
        {% endif %}
      </span>
      <h3>{{ editor.name | escape }}</h3>
      {% if editor.role %}<span class="editor-role">{{ editor.role | escape }}</span>{% endif %}
    </header>
    {% if uid or editor.qq or editor.email %}
    <dl>
      {% if uid %}
        <dt>洛谷</dt>
        <dd><a href="https://www.luogu.com.cn/user/{{ uid }}" target="_blank" rel="noopener noreferrer">UID {{ uid }} <span aria-hidden="true">↗</span></a></dd>
      {% endif %}
      {% if editor.qq %}
        <dt>QQ</dt>
        <dd><span class="editor-qq">{{ editor.qq | escape }}</span><button type="button" hidden aria-live="polite" title="复制{{ editor.name | escape }}的 QQ 号">复制</button></dd>
      {% endif %}
      {% if editor.email %}
        <dt>邮箱</dt>
        <dd><a href="mailto:{{ editor.email | escape }}">{{ editor.email | escape }}</a></dd>
      {% endif %}
    </dl>
    {% endif %}
  </article>
{% endfor %}
</div>
<script defer src="/contact/editors.js"></script>
