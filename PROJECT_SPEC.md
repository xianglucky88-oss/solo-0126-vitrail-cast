# 彩窗投光产品规格

从有限距离的灯经过有彩色玻片和铅缝的平面投光，在接收面渲染线性 RGB 彩斑并检测遮边采样。

## 业务规则

窗为 z=0 平面，灯在负 z，接收面在正 z。每个子像素沿点光线回求穿窗坐标。玻片交叠的线性透光率相乘，铅缝阻断直接光，窗外和玻片间空隙可透光。先按距离和入射角评估线性照度，平均后编码为屏幕 RGB。

## 职责与流程

浏览器与 Node HTTP 服务共享 `domain/run.js`，校验、领域计算、产物整理由各自模块负责。浏览器的计算在线程中执行，读取失败时保留上一次有效结果。示例与导入走同一入口。

- 逐子像素覆盖闭合。参见 `node tools/check.js coverage`。
- 铅缝改变光路分类。参见 `node tools/check.js lead`。
- 移动灯位改变窗面落点。参见 `node tools/check.js projection`。
- 熄灯时只剩均匀环境光。参见 `node tools/check.js zero`。
- 拒绝乱序的玻片顶点。参见 `node tools/check.js convex`。
- 拒绝窗前灯位。参见 `node tools/check.js plane`。
- 窗外直射可见。参见 `node tools/check.js framing`。
- 不同通道按玻片透色衰减。参见 `node tools/check.js filtering`。
- 子像素数改变边缘过渡。参见 `node tools/check.js quality`。
- 输出大小与接收面一致。参见 `node tools/check.js dimensions`。

自动化测试套件暂缓，随仓提供有界的生产流程检查命令。
