# 彩窗投光

从有限距离的灯经过有彩色玻片和铅缝的平面投光，在接收面渲染线性 RGB 彩斑并检测遮边采样。

## Linux 启动

需要 Node.js 20 或更新版本。前端为原生 HTML、CSS、JavaScript，后端使用 Node 标准库。无需拉取 npm 依赖。

```sh
npm run build
npm run check
npm start
```

在浏览器打开 `http://127.0.0.1:4126`。页面预载内置示例，可编辑 JSON 后应用，也可保存当前有效输入或导出产物。`HOST` 和 `PORT` 可覆盖监听地址。

用 `GET /api/vitrail-cast/demo` 取得有版本号的完整示例。`POST /api/vitrail-cast/run` 读取同格式 JSON，交付结果和过程证据。HTTP 结果里的像素或音频字节以数组表达。请求体和本地导入上限为 4 MB。

`npm run check` 按生产运算入口执行有界算例。自动化测试套件暂缓。业务细节见 `PROJECT_SPEC.md`。

## 多灯半影及透射遮挡

各面光源按确定性等面积采样分摊功率；每条光路穿过彩窗并依深度累乘轴对齐遮挡面的透射率。线性能量相加后仅叠加一次环境光，最后统一编码。结果包含未遮挡参照、光源能量及遮挡统计，采样量有上限。单点光源回归原渲染。

页面点击“载入进阶示例”，也可从 `GET /api/vitrail-cast/study-demo` 获取配置，再交由原计算接口。`study` 为可选参数。
