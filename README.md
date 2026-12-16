![MathDesign — Design freely. Build with geometry.](media/cover.jpg)

# MathDesign

**An agent skill for turning visual ideas into editable layouts, illustrations and interactions.** Start with a design you like. Then use coordinates, curves and shared data to keep its key relationships intact as the design changes.

Imagine a vinyl record peeking out from its sleeve. The visible part is a crescent. Its midpoint is the wrong place to put the spindle. MathDesign asks the agent to keep track of the whole disc, use its center for the grooves and rotation, then check the result in motion.

[Read the skill](skills/math-design/SKILL.md) · [Explore the math library](skills/math-design/references/index.md) · [中文说明](#中文说明)

## Install

Download the repository ZIP from **Code → Download ZIP** and extract it. Copy the entire [`skills/math-design`](skills/math-design/) folder into your agent's skills directory. Keep `SKILL.md`, `agents`, `examples`, `references` and `scripts` together.

For a project that reads skills from `.agents/skills/`, the resulting path should be `.agents/skills/math-design/SKILL.md`. Reload your agent if needed. No MATLAB installation is required. The two optional geometry helpers use Node.js with no third-party dependencies.

## Try it

> Use $math-design to make a vinyl player called Needle Drop. Let me change records, play music and scrub through a track.

Then try an edit.

> Slide the sleeve farther to the right. Keep the record spinning in place. Show the construction on a separate coordinate plot.

## Examples

| [Night aquarium](media/01-jellyfish.jpg) | [Trail shoe](media/02-trail.jpg) | [Vinyl player](media/03-vinyl.jpg) |
| --- | --- | --- |
| [![Jellyfish ticket page and a sampled bell surface](media/01-jellyfish.jpg)](media/01-jellyfish.jpg) | [![Trail shoe product page and component paths](media/02-trail.jpg)](media/02-trail.jpg) | [![Record player and concentric grooves](media/03-vinyl.jpg)](media/03-vinyl.jpg) |
| Five frequencies give the edge of the bell its ripples. | A shared transform keeps the shoe panels aligned. | The center of the disc stays fixed beneath the sleeve. |

Each image pairs a rendered page with a diagram drawn from its construction data. These are examples of what the skill can help express. The creative decisions still belong to the designer and the model.

## How it works

0. **Understand the brief.** Identify the audience, content, interactions and constraints.
1. **Compose freely.** Decide what matters visually, including any deliberate irregularities.
2. **Build the relationships.** Map the idea to coordinates. Share anchors, dimensions and transforms where the parts depend on one another.
3. **Review and refine.** Look at the rendered design with guides hidden. Change an input, check what moves and adjust the rule or composition as needed.
4. **Deliver.** Keep construction guides hidden unless the user asks to inspect them.

The [reference library](skills/math-design/references/index.md) offers eight areas of mathematics to consult as needed. For hands-on examples, see [responsive layout](skills/math-design/examples/layout.md), [contours](skills/math-design/examples/illustration.md), [interaction](skills/math-design/examples/interaction.md) and [common failure cases](skills/math-design/examples/failure-cases.md).

### Optional tools

Run these from the repository root in a terminal. The first command checks the portable examples. The second writes the [sample coordinate plan](skills/math-design/references/coordinates.md) to an SVG file.

```sh
node tests/design.cjs
node skills/math-design/scripts/plot.cjs > construction.svg
```

## 中文说明

**先自由构思，再用数学保留设计意图。** 例如，黑胶唱片的一半藏在封套后面，转动时仍要绕着整张唱片的圆心。让唱片、纹路和旋转动画共用这个圆心，移动封套时就能单独改变遮挡范围。

下载并解压仓库，把 [`skills/math-design`](skills/math-design/) 整个文件夹复制到所用智能体的技能目录。无需安装 MATLAB。可选的几何计算和绘图脚本只需要 Node.js。

> 用 $math-design 做一个叫「落针」的黑胶唱片播放器，能换唱片、播放音乐、拖动进度条。

> 把封套往右挪一点，唱片留在原地转。再单独画一张坐标底图，标出圆心和遮挡范围。

[五步工作流程](skills/math-design/SKILL.md)涵盖理解需求、自由构思、数学构造、检查与调整、交付。模型可以按需查阅[数学参考库](skills/math-design/references/index.md)，自行选择适合当前作品的表达方法。默认交付的画面隐藏辅助线。

*Version 0.9.0*
