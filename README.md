# RadCheck 4.8.2

Windows GCRIS 桌面助手和影联网公网用户脚本，共用离线文字核对规则。软件只提示疑点，不回写报告、不提交审核。结果可能误报或漏报，请人工复核。

> **先确认本机留稿权限。** 未设置时两端默认开启本地留稿，仅在获准使用的个人账号和设备上运行。桌面端可在「本地报告库」关闭保存，网页端可暂停自动记录。浏览器存储未另行加密。暂停保存不清除历史。请勿向仓库、议题或云端提交患者信息、报告、留稿、标记、日志、登录凭据及个人导出文件。

## 选择安装包

[4.8.2 发布页](https://github.com/Lilsong32/RadCheck-GCRIS/releases/tag/v4.8.2) · [版本记录](CHANGELOG.md)

| 场景 | 文件 | 说明 |
|---|---|---|
| Windows 桌面 | RadCheck-GCRIS-4.8.2.zip | 完整解压到新文件夹，退出旧托盘助手，启动 RadCheck-GCRIS-4.8.2.exe。保留同目录 node.exe。已附离线统计及空白记忆中心 |
| 影联网公网 | [RadCheck-Viewer.user.js](https://raw.githubusercontent.com/Lilsong32/RadCheck-GCRIS/main/RadCheck-Viewer.user.js) | 在用户脚本管理器中更新原脚本，保存并刷新。避免重复启用 |
| 单独统计 | RadCheck-Stats-4.8.1.zip | 在保存留稿的 Windows 账号下运行。无需启动 GCRIS |
| 空白记忆中心 | RadCheck-Memory-4.8.1.zip | 解压后用浏览器打开 HTML，按需导入本机统计 |

桌面程序未签名，请遵循所在机构的运行要求。首次使用请在获准测试环境以虚构文本确认读取、标记及配对。无需下载模型。GitHub 自动生成的源码包不含 Windows 运行程序。

## 桌面端标记错误

1. 所见和诊断均有文字且已开启文本保存时，选中 1 至 200 字，按 **Ctrl+Alt+M**。托盘「快捷键设置」可以改键。
2. 看到「已标记」后在原栏修改，停笔等待核对。仅跟踪最新选区，60 秒内上下文和另一栏保持一致时尝试配对。切换焦点、修改多处或不支持选区读取时可能无法配对。
3. 在托盘「纠错标记中心」核实候选，选择漏检、误报、提示准确或仅改写。标记片段按当前 Windows 账号加密保存在本机。可解除配对或删除标记。
4. 近 7 天的汇总只含固定分类、日期和计数，包含未确认项。汇总日期可能重叠。具体内容见[操作说明](desktop/usage.txt)。

## 网页与个人记忆

公开脚本仅匹配影联网公网 HTTPS 站点。历史查询使用当前登录会话和页面所选团队，团队不明确时停止直接查询。姓名相同的检查只作候选，调阅前需核实患者身份及检查日期。网页端不含桌面选区快捷键。

[离线统计](offline-stats/usage.txt)按所见和诊断分别统计英文技术词、节段、单位和八个部位的用语。一个片段包含多个部位时只计入全局。统计为累计快照，去重文本组合数不代表患者数。记忆中心内置虚构练习题和空白记录，个人提醒默认关闭，不更新模型权重。

## 从源码构建和测试

使用 Windows x64、.NET Framework 4.x 编译器、PowerShell、Python 3.10+ 和 Node.js 24.16.0 Windows x64。将匹配的 node.exe 放到仓库根目录或加入 PATH，构建会验证文件哈希。在仓库根目录执行以下命令。

\`\`\`powershell
.\build.ps1
python assemble-web.py --check
.\test.ps1
\`\`\`

- [desktop](desktop/) 包含桌面源码。调整 desktop/Core.js 后运行 \`python assemble-web.py\` 同步公网脚本，再运行测试。修改网页界面请编辑 web.template.js。
- [tests](tests/) 使用虚构文本对照两端规则和位置。测试还构建空白记忆中心、离线统计及其自检程序。单独的 Windows 富文本框选区测试可在 desktop 目录运行 \`.\Test43.exe --fixture482\`。
- [offline-stats](offline-stats/) 沿用 [3.3 词典基线](legacy/3.3/Core.js) 保持旧统计口径。[memory](memory/) 只构建空白页面。Node、Mondo 和 Uberon 许可文件见仓库根目录。

[3.3 源码归档](legacy/3.3/) · [早期用语学习分析](docs/batch-learning-500.md)
