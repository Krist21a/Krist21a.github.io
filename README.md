<div align="center">

# Krist21a · Robotics Research

**Bilingual Interactive Experimental Reports in Manipulation, Locomotion & Active Perception**

[![Live Site](https://img.shields.io/badge/Live_Site-krist21a.github.io-0F172A?style=flat-square)](https://krist21a.github.io/)
[![Static & Zero-CDN](https://img.shields.io/badge/Build-Zero_CDN_%2F_Pure_Static-10B981?style=flat-square)](#run--verify-locally)
[![Bilingual](https://img.shields.io/badge/Lang-English_%7C_%E4%B8%AD%E6%96%87-1E3A8A?style=flat-square)](https://krist21a.github.io/?lang=zh)

**English** · [中文](README.zh-CN.md) · [Live Homepage](https://krist21a.github.io/) · [中文主页](https://krist21a.github.io/?lang=zh) · [GitHub Profile](https://github.com/Krist21a)

</div>

Four bilingual experimental reports plus the **90-second sound-on showreel [*After Contact*](reel.html)**, with paired controls, interactive charts, and downloadable CSV evidence. No build step or external CDN is required.

- [*After Contact*](reel.html) links three spatial scales: quadruped recovery (`argos-quadruped`), surgical tray sorting & handover (`scrub-hands`), and flexible cable latching (`THREADLOCK`).
- All footage shows physics simulations with explicit playback-speed and single-rollout notes.

---

## 🧪 Interactive Studies

<table>
  <tr>
    <td align="center" width="50%">
      <a href="https://krist21a.github.io/assembly.html"><img src="media/assembly.jpg" alt="Dual-Panda flexible cable assembly" width="100%" /></a>
      <br /><b>Closing the Latch (FPC Assembly)</b>
      <br /><sub><a href="https://krist21a.github.io/assembly.html">Interactive report</a> · <a href="https://github.com/Krist21a/THREADLOCK"><code>THREADLOCK</code></a></sub>
    </td>
    <td align="center" width="50%">
      <a href="https://krist21a.github.io/stitch.html"><img src="media/stitch.jpg" alt="Four-arm RCM deformable sheet manipulation" width="100%" /></a>
      <br /><b>Between Passes (Four-Arm RCM)</b>
      <br /><sub><a href="https://krist21a.github.io/stitch.html">Interactive report</a> · <a href="https://github.com/Krist21a/davinci-deformable-manipulation"><code>davinci-deformable-manipulation</code></a></sub>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <a href="https://krist21a.github.io/argos.html"><img src="media/argos-dog.jpg" alt="Unitree Aliengo quadruped in MuJoCo studio simulation" width="100%" /></a>
      <br /><b>ARGOS (Quadruped Recovery)</b>
      <br /><sub><a href="https://krist21a.github.io/argos.html">Interactive report</a> · <a href="https://github.com/Krist21a/argos-quadruped"><code>argos-quadruped</code></a></sub>
    </td>
    <td align="center" width="50%">
      <a href="https://krist21a.github.io/lab.html"><img src="media/lab.png" alt="Active perception budgeted handover" width="100%" /></a>
      <br /><b>A Second Look (Active Perception)</b>
      <br /><sub><a href="https://krist21a.github.io/lab.html">Interactive report</a> · <a href="https://github.com/Krist21a/robotics-research-lab"><code>robotics-research-lab</code></a></sub>
    </td>
  </tr>
</table>

Direct page links: [Assembly](assembly.html) · [Four-arm manipulation](stitch.html) · [ARGOS](argos.html) · [Active sensing](lab.html)

---

## 🛠️ Companion Platforms & Simulators

| Repository | Focus |
| :--- | :--- |
| [`THREADLOCK`](https://github.com/Krist21a/THREADLOCK) | Two Panda arms + Allegro dexterous hand FPC assembly (`20/20` vs `0/20` P1 retention, 32 s Blender film) |
| [`scrub-hands`](https://github.com/Krist21a/scrub-hands) | Paired MuJoCo studies with two Franka Hands (*When is a second hand worth it?*) |
| [`kuavo-bimanual-manipulation`](https://github.com/Krist21a/kuavo-bimanual-manipulation) | Unified Kuavo humanoid benchmarks in MuJoCo + ROS Noetic (MPC/WBC, ACT, DP3 & 3D industrial sorting) |
| [`AutoStitch-Sim`](https://github.com/Krist21a/AutoStitch-Sim) | Offline dual-arm UR5 / UR5e laparoscopic suturing simulator (`S0–S8`, 3D tetrahedral pad & stereo review) |
| [`davinci-multiarm-rcm-simulation`](https://github.com/Krist21a/davinci-multiarm-rcm-simulation) | CoppeliaSim multi-arm da Vinci-style RCM simulation & autonomous cutting platform |
| [`modular-dual-arm-laparoscopic-surgical-robot`](https://github.com/Krist21a/modular-dual-arm-laparoscopic-surgical-robot) | Real-hardware dual-arm surgical robot showcase (10-axis CANopen, 4 PCBs, Maker China 1st Prize) |

---

## 🚀 Run & Verify Locally

Serve this folder as static files or open `index.html` locally — **no build step or CDN is required**.

```bash
python -B verify_assets.py
```

Checks SHA-256 checksums against `SHA256SUMS`, allowed file types, Python syntax, sensitive-string rules, and relative HTML/Markdown links. See [credits](media/CREDITS.txt) and [third-party notices](THIRD_PARTY_NOTICES.md).
