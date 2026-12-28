# 音乐文件夹

把 mp3（或 m4a / ogg / wav）放到这个文件夹里，例如：

```
static/anime/music/my-song.mp3
```

然后在 `static/anime/config.js` 的 `music.tracks` 里加一行：

```js
{ title: "歌名", artist: "歌手", src: "anime/music/my-song.mp3" }
```

## 播放网络链接

- **音频直链**：`{ title: "歌名", src: "https://xxx/yyy.mp3" }`
- **B 站视频**：`{ title: "视频名", bilibili: "BV1xx411c7mD" }` 或写完整视频链接
  （B 站没有公开的音频直链，所以使用官方内嵌小窗，播放的是画面 + 声音；
   收起音乐盒时会保留一个小窗继续播放）

也可以在网页的音乐盒里点「＋」，直接粘贴链接；这种方式只保存在**
你当前浏览器的 localStorage** 里，换设备/清缓存就没了，适合临时听。

> 本地文件一定要放在 `static/anime/music/`，不要只放 `docs/`：
> Gmeek 构建时会清空 `docs/`，再自动把 `static/` 复制过去。
