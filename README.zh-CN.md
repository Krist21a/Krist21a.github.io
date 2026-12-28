<div align="center">

# Krist21a · 机器人研究主页

**操作、运动控制与主动感知方向的双语交互式实验报告**

[![Live Site](https://img.shields.io/badge/Live_Site-krist21a.github.io-0F172A?style=flat-square)](https://krist21a.github.io/?lang=zh)
[![Static & Zero-CDN](https://img.shields.io/badge/Build-Zero_CDN_%2F_Pure_Static-10B981?style=flat-square)](#本地浏览与校验)
[![Bilingual](https://img.shields.io/badge/Lang-English_%7C_%E4%B8%AD%E6%96%87-1E3A8A?style=flat-square)](https://krist21a.github.io/)

[English](README.md) · **中文** · [英文主页](https://krist21a.github.io/) · [中文主页](https://krist21a.github.io/?lang=zh) · [GitHub 主页](https://github.com/Krist21a)

</div>

本站点收录 **5 项精选研究**与 **90 秒有声仿真短片[《接触之后》](reel.html)**，均包含配对对照实验、交互图表与可下载的 CSV 原始数据表；纯静态构建，**无需打包步骤或外部 CDN**。

- [《接触之后》放映厅](reel.html)串联三个空间尺度：四足触地恢复（`argos-quadruped`）、器械分拣与双臂交接（`scrub-hands`）及柔性排线锁合（`THREADLOCK`）。
- 全部画面为物理仿真，明确标注变速回放与单开发例边界。

---

## 🧪 交互式实验报告

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://krist21a.github.io/assembly.html?lang=zh"><img src="media/assembly.jpg" alt="双臂 Panda 柔性线缆装配" width="100%" /></a>
      <br /><b>Closing the Latch（FPC 柔性线缆装配）</b>
      <br /><sub><a href="https://krist21a.github.io/assembly.html?lang=zh">交互报告</a> · <a href="https://github.com/Krist21a/THREADLOCK"><code>THREADLOCK</code></a></sub>
    </td>
    <td align="center" width="50%">
      <a href="https://krist21a.github.io/stitch.html?lang=zh"><img src="media/stitch.jpg" alt="四臂 RCM 柔性膜片操作" width="100%" /></a>
      <br /><b>Between Passes（四臂连续穿引）</b>
      <br /><sub><a href="https://krist21a.github.io/stitch.html?lang=zh">交互报告</a> · <a href="https://github.com/Krist21a/davinci-deformable-manipulation"><code>davinci-deformable-manipulation</code></a></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="https://krist21a.github.io/argos.html?lang=zh"><img src="media/argos-dog.jpg" alt="Unitree Aliengo 四足机器人 MuJoCo 仿真渲染图" width="100%" /></a>
      <br /><b>ARGOS（四足探测与恢复）</b>
      <br /><sub><a href="https://krist21a.github.io/argos.html?lang=zh">交互报告</a> · <a href="https://github.com/Krist21a/argos-quadruped"><code>argos-quadruped</code></a></sub>
    </td>
    <td align="center" width="50%">
      <a href="https://krist21a.github.io/lab.html?lang=zh"><img src="media/lab.png" alt="预算受限交接主动感知" width="100%" /></a>
      <br /><b>A Second Look（主动视觉刷新）</b>
      <br /><sub><a href="https://krist21a.github.io/lab.html?lang=zh">交互报告</a> · <a href="https://github.com/Krist21a/robotics-research-lab"><code>robotics-research-lab</code></a></sub>
    </td>
  </tr>
</table>

页面直达：[柔性装配](assembly.html) · [四臂操作](stitch.html) · [ARGOS](argos.html) · [主动感知](lab.html)

---

## 🛠️ 关联平台与仿真仓库

| 仓库 | 内容定位 |
| :--- | :--- |
| [`THREADLOCK`](https://github.com/Krist21a/THREADLOCK) | 双 Panda + Allegro 灵巧手柔性排线装配（P1 `20/20` vs `0/20`，32 秒一镜到底影片） |
| [`scrub-hands`](https://github.com/Krist21a/scrub-hands) | 双 Franka 机械手配对仿真实验（《第二只手什么时候值得出动？》） |
| [`kuavo-bimanual-manipulation`](https://github.com/Krist21a/kuavo-bimanual-manipulation) | Kuavo 双臂人形机器人统一基准（MuJoCo + ROS Noetic：MPC/WBC、ACT、DP3 与 3D 工业分拣） |
| [`AutoStitch-Sim`](https://github.com/Krist21a/AutoStitch-Sim) | 离线双臂 UR5 / UR5e 腔镜缝合仿真工作台（`S0–S8`、三维四面体软垫与双目复核） |
| [`davinci-multiarm-rcm-simulation`](https://github.com/Krist21a/davinci-multiarm-rcm-simulation) | CoppeliaSim 四臂达芬奇式 RCM 协同仿真与自主切割平台 |
| [`modular-dual-arm-laparoscopic-surgical-robot`](https://github.com/Krist21a/modular-dual-arm-laparoscopic-surgical-robot) | 分体式双臂腔镜手术机器人实机展示（十轴 CANopen、四类 PCB、创客中国一等奖） |

---

## 🚀 本地浏览与校验

直接以静态文件服务启动本目录，或在浏览器本地打开 `index.html` 即可——**无需任何构建步骤或 CDN**。

```bash
python -B verify_assets.py
```

该脚本校验 `SHA256SUMS` 哈希清单、文件类型、Python 语法、敏感路径规则与本地相对链接。资产署名与第三方许可请见 [credits](media/CREDITS.txt) 与 [third-party notices](THIRD_PARTY_NOTICES.md)。
