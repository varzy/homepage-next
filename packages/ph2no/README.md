## ph2no

把本地照片上传到 R2 并写入 Notion Photos 数据库（`NOTION_MOMENTS_DATABASE_ID`）。

```bash
pnpm ph2no:upload                  # 仓库根目录，默认读取 ~/Desktop/PhotosPortal
pnpm ph2no:upload /path/to/dir     # 指定目录
```

- 目录下第一层子目录名即相册（`album`），根目录的照片无相册。
- 每张照片压缩为一个 WebP（最长边 2560），按拍摄年份存到 `moments/{年份}/{sha256(原图)[:16]}.webp`，即 `https://cdn.varzy.me/moments/2026/xxx.webp`（EXIF 无拍摄时间的放 `moments/undated/`）；缩略图由 Cloudflare Image Transformations 动态生成，这里不上传。上传的图片不含 EXIF（含 GPS）。
- 幂等：以 `url` 判重，已在 Notion 的照片会跳过；R2 对象已存在也会跳过。原图不会被移动或删除。
- 首次运行会自动给数据库补齐缺失的列：`url`、`photo`（文件列，指向同一 URL）、`brief`（简介，留空由手填）、`width`、`height`、`device`、`lens`、`place`、`date_taken`、`album`、`aperture`、`shutter_speed`、`iso`、`focal_length`（35mm 等效，缺失时为实际焦距）。
- 需要环境变量：`NOTION_API_SECRET`、`NOTION_MOMENTS_DATABASE_ID`、`R2_*`（读取仓库根 `.env`）。
