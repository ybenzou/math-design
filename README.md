![MathDesign 1.0 — a dahlia and its construction curves](media/cover.jpg)

**MathDesign** is an agent skill for editable layouts, illustrations, and interactions. Shared geometry keeps related parts aligned as you make changes.

[Skill](skills/math-design/SKILL.md) · [Math library](skills/math-design/references/index.md) · [Visual character](skills/math-design/references/expression.md) · [License](LICENSE)

## Install

```sh
npx skills add ybenzou/math-design
```

Or [download the ZIP](https://github.com/ybenzou/math-design/archive/refs/heads/main.zip) and copy [`skills/math-design`](skills/math-design/) into your agent’s skills directory.

## Try it

> Use $math-design to build a record player with a sliding sleeve.

> Move the sleeve to the right. Keep the record spinning around the same point.

| [Aquarium](media/01-jellyfish.jpg) | [Trail shoe](media/02-trail.jpg) | [Turntable](media/03-vinyl.jpg) |
| --- | --- | --- |
| [![Jellyfish and its wave profile](media/01-jellyfish.jpg)](media/01-jellyfish.jpg) | [![Trail shoe and its Bézier outline](media/02-trail.jpg)](media/02-trail.jpg) | [![Vinyl record and its pivot](media/03-vinyl.jpg)](media/03-vinyl.jpg) |

## Draw the cover flower

Run the [example](examples/bloom.cjs) with Node.js. Change the seed or petal count to explore variations.

```sh
node examples/bloom.cjs flower.svg 19 164 --guides
node examples/bloom.cjs petals.svg 27 120
```

## License

Use MathDesign for free and sell your work without attribution or royalties.

Share the original or modified skill for free. Keep the copyright notice and [license](LICENSE), and note any changes. Sales, paid bundles, and paid access to the skill require prior written permission.
