<div align="center">

# FROSTLINE　/　极寒边界

**POLAR STATION 07　 ·　 第一人称科幻生存　 ·　 五章剧情与四种快速行动**

[![发行版](https://img.shields.io/badge/v1.1.2-浮冰渡口-ff9854)](https://github.com/2Whiteding/FROSTLINE-Play/releases/tag/v1.1.2)
![Godot](https://img.shields.io/badge/Godot-4.5.1-498bb6)
![平台](https://img.shields.io/badge/Windows_x64-WebGL_2-53ded3)

**[▶ 在线试玩](https://2whiteding.github.io/FROSTLINE-Play/play.html)　 ·　 [下载 Windows 版](https://github.com/2Whiteding/FROSTLINE-Play/releases/download/v1.1.2/FROSTLINE-Windows.zip)　 ·　 [下载 Web 版](https://github.com/2Whiteding/FROSTLINE-Play/releases/download/v1.1.2/FROSTLINE-Web.zip)　 ·　 [游戏官网](https://2whiteding.github.io/FROSTLINE-Play/)**

![第五章实机画面，货橇沿港区轨道接近 17 号船的冷藏舱](harbor.png)

</div>

磁暴切断了 07 号科研站的电力。你是值班的应急维护工程师，手里只剩一条能用的备用线路。把电送到检修廊取暖，还是打开货运闸，冒着风雪抄近路？

从这次选择开始，你将潜入井底寻找回声的源头，趁短暂的风歇引导救援机降落，最后驾驶雪地车穿过南坡，把货橇送进渡船的冷藏舱。

## 从科研站到渡口

| 01　余电 | 02　冰下回声 |
| --- | --- |
| ![科研站与雪山](clarity-station.png) | ![井筒上廊与钻井阵列](echo-preview.png) |
| 选择供电路线，校准温控主泵。回站前留意无线电，可追踪支线《失联的观测员》。 | 从上廊下到井底，比较两条支路的回声。修复后记得回到上层复测。 |
| **03　白障引航** | **04　南坡余响** |
| ![救援机进场](landing-preview.png) | ![雪地车经过南坡冰洞](ridge.png) |
| 观察风向袋，在两阵强风之间点亮引航灯。错过降落窗口，可以等待下一轮。 | 驾驶履带车，转动测向仪，锁定信号峰值。冰洞里还留着一张照片。 |

### 05　浮冰渡口

| 标尺旁读潮 | 货橇进港 |
| --- | --- |
| ![潮位曲线与两米分界线](tide.png) | ![进港时的制动指针与斜纹区](brake.png) |
| 给岸电柜送电，在高台预选线路。去标尺读取六秒曲线，比较水线与橙色分界，再到道岔确认。 | 跟随货橇接近船尾，指针进入斜纹区时按 **E** 或 **空格**。错过时系统会接管，封舱后还要发送记录。 |

**想直接试玩新内容？** 进入「剧情行动」，在右侧选择「05 浮冰渡口」。未按顺序完成第四章时可以独立体验，进度不会写入第五章剧情档。正常剧情中途退出运输，再次进入会从发车前的安全点继续。

## 开始游玩

| 平台 | 启动方式 |
| --- | --- |
| [在线试玩](https://2whiteding.github.io/FROSTLINE-Play/play.html) | 使用支持 WebGL 2 的桌面浏览器。首次下载约 12.4 MB，后续可复用已校验的缓存，点击画面启用声音和鼠标。 |
| [Windows x64](https://github.com/2Whiteding/FROSTLINE-Play/releases/download/v1.1.2/FROSTLINE-Windows.zip) | 完整解压，运行 `Windows/FROSTLINE.exe`，保留同目录的 PCK 文件。程序未签名，可用 [SHA-256 清单](https://github.com/2Whiteding/FROSTLINE-Play/releases/download/v1.1.2/SHA256SUMS.txt) 校验。 |
| [离线单页](https://github.com/2Whiteding/FROSTLINE-Play/releases/download/v1.1.2/FROSTLINE.html) | 下载后用桌面 Edge 打开，无需联网。首次启动要解码完整游戏包。 |
| [Web 压缩包](https://github.com/2Whiteding/FROSTLINE-Play/releases/download/v1.1.2/FROSTLINE-Web.zip) | 在 Windows 解压后双击 `Web/play_web.cmd`。它只在本机提供游戏文件，关闭窗口即可停止。 |

Windows 和浏览器分别保存进度。在线版请使用同一浏览器和站点继续游戏。Windows 可在「系统设置 → 存档位置」选择可写目录，也可从 `Play-Portable.cmd` 启动并使用游戏旁的 Saves 文件夹。升级前请备份已有存档。

进入菜单只加载 16 个基础资源块。五章各有独立资源包，选中后下载并在浏览器内缓存。网络较慢时，可以返回菜单或重试。下载完成后如出现「进入行动」，点按即可启用鼠标。

在线版仅从 jsDelivr 加载部分公开 Godot 引擎块，失败时转回原站。若网络限制 CDN，请选择[仅原站加载](https://2whiteding.github.io/FROSTLINE-Play/play.html?origin=1)。仍无法启动时，请选择[兼容加载](https://2whiteding.github.io/FROSTLINE-Play/play.html?classic=1)或下载离线单页。兼容模式下载量更大。

## 操作速查

| 场景 | 键位 |
| --- | --- |
| 步行 | WASD 移动，鼠标转向，Shift 奔跑，空格跳跃，E 交互 |
| 生存 | Q 或左键释放脉冲，F 加热，G 开关烟雾 |
| 雪地车 | W / S 前进或倒车，A / D 转向，空格刹车，V 切换视角，L 开灯 |
| 测向与运输 | E 展开测向仪或锁定，R 收起。渡口用方向键和回车选线，E 或空格靠泊 |
| 通用 | Tab 查看地图或任务状态，Esc 暂停或返回 |

## 四种快速行动

| 模式 | 目标 |
| --- | --- |
| 能源恢复 | 接通地下配电室与观测塔，回到反应站完成同步。 |
| 极寒撤离 | 领取信标、呼叫救援，在持续降温中赶往撤离坪。 |
| 事故调查 | 集齐四份记录，在观测塔还原事故经过。 |
| 无尽维护 | 在寒潮和干扰中抢修设备，尽可能延长值守时间。 |

## 项目结构

![项目结构图，主场景管理剧情、快速行动和场景交互，共享界面、音效与存档，分别导出 Windows 和 Web](system-map.svg)

主场景负责进入关卡、暂停和结算。剧情章节各有自己的任务规则，快速行动则共用科研站地图。两者都使用同一套角色控制、界面和音效系统，剧情进度与快速行动成绩分别保存。

本仓库提供展示站、浏览器运行文件和[游戏发行包](https://github.com/2Whiteding/FROSTLINE-Play/releases/tag/v1.1.2)。`index.html` 是展示首页，`play.html` 负责启动游戏，`engine/` 提供分块资源，`index.wasm` 和 `index.pck` 分别是兼容模式使用的引擎和游戏数据。GitHub 自动生成的 Source code 压缩包仅包含本仓库文件，游玩请下载上方的游戏包。

[版权与照片署名](NOTICE.txt) · [Godot](GODOT-LICENSES.txt) · [Noto Sans SC](OFL-NotoSansSC.txt) · [Chakra Petch](OFL-ChakraPetch.txt)
