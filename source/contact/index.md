---
title: 联系编辑部
description: 给 black报 投稿、提供线索，或告诉我们哪篇文章需要更正。
comments: false
# 新增编辑时复制一组资料。洛谷可填 UID 或个人主页链接，QQ 请加引号。
# 只填写同意公开的联系方式；留空的字段不会显示在卡片上。
editors:
  - name: 无墨聆述
    role: 总编辑
    luogu: https://www.luogu.com.cn/user/1761654
    qq:
    email:
---

## 投稿与线索

想把机房里的故事写进 black报？可以从[编辑列表](#编辑列表)里选一位编辑，直接联系或在洛谷上私信。文字、图片、音频和视频都欢迎，只有一句线索也行。

投稿时，请告诉我们你希望用什么名字署名。如果想投给「树洞」，可以注明**匿名刊登**。

## 纠错与建议

发现文章有误，或想推荐下一期的选题？欢迎 [在 GitHub 上留言](https://github.com/black-pap/black-pap.github.io/issues/new)。纠错时请附上文章链接，标出需要更正的地方。

**GitHub 留言是公开的。** 匿名稿件和涉及个人隐私的内容，请私信编辑。

## 编辑列表

<link rel="stylesheet" href="/contact/editors.css">
<div class="editor-cards">
{% for editor in editors %}
  {% set uid = (editor.luogu or '') | string | replace(r/^.*\/user\//, '') | int %}
  <article class="editor-card">
    <header>
      <span class="editor-initial" aria-hidden="true">{{ editor.name | string | first | escape }}</span>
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
