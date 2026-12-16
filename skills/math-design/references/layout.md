# Proportion and optimization · 比例与优化

## Golden ratio · 黄金分割

φ = (1 + √5)/2. For usable span U and a proposed ratio r:1, x = Ur/(1+r). At r = φ, x/U = 1/φ ≈ 0.618034.

U excludes margins and gaps. Equal shares, measured content or another r are independent alternatives. The identity says nothing about aesthetic preference.

## Constrained split · 有约束的分配

For x + y = U, minimum widths a,b and target t, the minimizer of (x−t)² is min(max(t,a),U−b) when a+b ≤ U.

With U = 1000 and t = 1000/φ, x ≈ 618.03. If b = 450 and a ≤ 550, x becomes 550. If a+b > U the stated constraints are infeasible.

## 11 Modular grid · 模数网格

n equal tracks in width W with margin m on each side and gap g have width (W−2m−(n−1)g)/n.

n is a free positive integer. A negative result signals an infeasible allocation.

## 12 Geometric progression · 等比序列

sᵢ = s₀rⁱ. A positive total factor q over k intervals gives r = q^(1/k).

Rounding each step accumulates error.

## 18 Similar triangles · 相似三角形

A common angle and parallel opposing sides preserve the ratio of corresponding lengths.

Different depth or projection can change screen-space ratios.

## 34 Treemap · 矩形树图

For nonnegative weights and total S > 0, ideal tile area is Aᵢ = A wᵢ/S.

Borders and padding alter visible area. Many rectangle arrangements satisfy the same weights.

## 35 Circle packing · 圆堆积

With area proportional to weight, rᵢ = √(kwᵢ/π). Disjoint disks satisfy ‖cᵢ−cⱼ‖ ≥ rᵢ+rⱼ.

Radius proportional to weight would encode its square in area.

## 40 Lloyd relaxation · 劳埃德松弛

Each free site moves to its Voronoi cell's density-weighted centroid, reducing the squared-distance objective for fixed cells.

Empty cells have no centroid. A stable arrangement can be a local optimum.

## 57 Perceptual colour interpolation · 感知色彩插值

Linear interpolation in a chosen colour space gives c(t) = (1−t)c₀+tc₁.

Output gamut and perceived contrast depend on the display conversion.

## 58 Area centroid · 面积重心

For parts of area Aᵢ with centroids pᵢ, c = Σ Aᵢpᵢ / Σ Aᵢ. Holes can carry negative area.

A nonzero total is required. Geometry alone does not determine perceived balance.

## 59 Optical overshoot · 视觉超出

The signed displacement of a curved extremum from an alignment line is measurable at display size.

The preferred correction is a perceptual judgement.

## 60 Optical size · 光学尺寸

A feature of width w rendered at scale s spans sw display units before rasterization.

The same proportions can yield different apparent openings at different resolutions.
