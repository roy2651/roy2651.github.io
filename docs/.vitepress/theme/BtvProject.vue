<script setup>
import { withBase } from 'vitepress'

defineProps({ compact: Boolean })
const repo = 'https://github.com/roy2651/bTV'
const project = withBase('/projects/btv.html')
const article = withBase('/articles/btv.html')
</script>

<template>
  <div class="btv" :class="{ compact }">
    <a v-if="!compact" class="back" :href="withBase('/projects.html')">← 个人项目</a>
    <section class="intro">
      <div>
        <div class="wordmark"><img :src="withBase('/btv/btv.svg')" width="46" height="46" alt="">bTV</div>
        <h2 v-if="compact">用遥控器，在大屏看 B 站</h2>
        <h1 v-else>打开电视，<br>就能看 B 站。</h1>
        <p>坐在沙发上挑视频、追番、看关注的直播。电视直接播放，无需手机投屏。</p>
        <div class="actions">
          <a v-if="compact" class="cta" :href="project">项目主页 →</a>
          <a v-else class="cta" :href="repo + '/releases/latest'">下载 APK ↓</a>
          <a :href="article">开发笔记</a>
          <a :href="repo" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
        </div>
      </div>
      <a :href="compact ? project : withBase('/btv/home.jpg')" class="screen">
        <img :src="withBase('/btv/home.jpg')" width="1600" height="900" alt="bTV 首页，遥控器焦点落在第一张视频封面上">
      </a>
    </section>
    <template v-if="!compact">
      <nav aria-label="bTV 使用指南">
        <a href="#install">安装与更新</a><a href="#remote">遥控器指南</a><a href="#faq">常见问题</a>
        <a :href="repo + '/releases'">版本记录 ↗</a>
      </nav>
      <section id="install" class="guide">
        <h2>安装与更新</h2>
        <p>支持 Android 5.0 及以上的电视、投影仪和电视盒子。设备须允许安装第三方 APK。</p>
        <ol>
          <li>打开 <a :href="repo + '/releases/latest'">GitHub 正式版下载页</a>，在 Assets 里选后缀为 .apk 的安装包。</li>
          <li>把文件复制到 U 盘，在电视的文件管理器中打开并按提示安装。</li>
          <li>启动 bTV 即可浏览推荐。想看关注列表时，在「账号」里用哔哩哔哩手机 App 扫码登录。</li>
        </ol>
        <p class="notice">2.0 启用独立正式签名。若旧版提示签名冲突，需要先卸载旧版。卸载会清除本机设置和登录状态，请先确认能重新登录。后续可在「设置 → 通用 → 检查更新」查看新版本。</p>
      </section>
      <section id="remote" class="guide">
        <h2>遥控器指南</h2>
        <dl>
          <dt>进入栏目</dt><dd>在侧栏上下选中栏目，按右键直接进入内容。第一列按左键回侧栏。</dd>
          <dt>换一批</dt><dd>推荐页第一行按上键，再按确定。刷新后按下键回到视频。继续往下浏览可自动加载更多。</dd>
          <dt>点播</dt><dd>按确定暂停或继续。控制栏隐藏时按左右键快退或快进，按下键调出控制栏。</dd>
          <dt>看直播</dt><dd>登录后在「直播 → 我的关注」找正在开播的 UP 主。暂停后可选「回到实时」，卡顿时选「刷新直播」。</dd>
        </dl>
        <div class="shots">
          <figure v-for="item in [['live', '直播选台'], ['player', '回到实时与画质切换']]" :key="item[0]">
            <a :href="withBase('/btv/' + item[0] + '.jpg')"><img :src="withBase('/btv/' + item[0] + '.jpg')" width="1600" height="900" loading="lazy" :alt="item[1]"></a>
            <figcaption>{{ item[1] }}</figcaption>
          </figure>
        </div>
      </section>
      <section id="faq" class="guide">
        <h2>常见问题</h2>
        <details><summary>一定要登录吗？</summary><p>公开内容可以直接浏览。关注、收藏、历史记录以及部分画质需要相应的账号权限。</p></details>
        <details><summary>播放卡顿或黑屏怎么办？</summary><p>先换到较低画质。点播可以在播放设置中切换到 AVC，直播可以刷新线路。可用画质取决于片源、账号、网络和设备解码能力。</p></details>
        <details><summary>这是官方应用吗？</summary><p>bTV 是基于 BBLL Revive 修改的第三方开源客户端，与哔哩哔哩没有官方关联。遵循 GPL-2.0 许可。遇到问题可在 <a :href="repo + '/issues'">GitHub Issues</a> 反馈，请勿上传账号信息和登录二维码。</p></details>
      </section>
    </template>
  </div>
</template>

<style scoped>
.btv { padding-top: 30px; }
.compact { padding-bottom: 42px; border-bottom: 1px solid var(--vp-c-divider); }
.back, figcaption { font-size: 14px; color: var(--vp-c-text-2); }
.intro { display: grid; grid-template-columns: .84fr 1.16fr; gap: 6%; align-items: center; padding: clamp(32px, 6vw, 70px) 0; }
.compact .intro { padding: 0; grid-template-columns: 1fr 1.09fr; gap: 5%; }
.wordmark { display: flex; gap: 12px; align-items: center; font-size: 36px; font-weight: 850; letter-spacing: -.05em; }
.wordmark img { width: 46px; }
h1 { font-size: clamp(38px, 4.8vw, 62px); font-weight: 800; line-height: 1.22; letter-spacing: -.04em; margin: 24px 0 16px; }
h2 { font-size: clamp(21px, 2.3vw, 28px); font-weight: 720; line-height: 1.4; margin: 16px 0; }
p, li, dd { font-size: 16px; color: var(--vp-c-text-2); line-height: 1.9; }
.actions, nav { display: flex; flex-wrap: wrap; gap: 14px 24px; align-items: center; font-size: 15px; font-weight: 600; }
.actions { margin-top: 28px; }
.actions .cta { padding: 11px 22px; color: white; background: #6341d2; border-radius: 30px; }
.actions .cta:hover { color: white; background: #502cbf; }
.screen { display: block; border: 6px solid #292a38; border-radius: 17px; overflow: hidden; box-shadow: 0 20px 44px #38249529; }
.screen img, .shots img { width: 100%; height: auto; display: block; }
nav { border-block: 1px solid var(--vp-c-divider); justify-content: space-between; padding: 20px 0; }
.guide { padding: 32px 0 6px; max-width: 940px; margin: auto; }
.guide a { color: var(--vp-c-brand-1); font-weight: 600; }
ol { padding-left: 1.45em; list-style: decimal; margin: 15px 0; }
.notice { padding: 10px 20px; border-left: 3px solid #9d83fc; background: var(--vp-c-bg-soft); border-radius: 0 10px 10px 0; font-size: 15px; }
dl { display: grid; gap: 16px; grid-template-columns: auto 1fr; }
dt { font-weight: 650; line-height: 1.9; }
.shots { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; margin-top: 28px; }
.shots img { border-radius: 10px; }
figcaption { margin-top: 8px; }
details { padding: 17px 0; border-bottom: 1px solid var(--vp-c-divider); }
summary { cursor: pointer; font-weight: 600; }
details p { padding-top: 10px; }
@media (max-width: 760px) {
  .intro, .compact .intro, .shots { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  nav { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; }
  .actions { font-size: 14px; gap: 14px; }
  .actions .cta { padding: 11px 16px; }
  dl { display: block; }
  dd { margin-bottom: 15px; }
}
</style>
