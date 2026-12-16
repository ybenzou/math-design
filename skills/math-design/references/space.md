# Spatial geometry · 计算几何与投影

## 17 Boolean difference · 布尔差

A ∖ B consists of points inside A and outside B.

Fill rules and boundary membership affect holes and touching edges.

## 27 Isolines · 等值线

A level set consists of all p such that f(p) = c. On a linear edge the crossing fraction is (c−f₀)/(f₁−f₀).

Equal edge values make the fraction undefined. Saddle cells can have two possible connections.

## 28 Signed distance · 有向距离

An oriented boundary field has magnitude equal to the closest distance and sign determined by inside or outside.

A general implicit field with the same zero contour can distort offset widths.

## 29 Poisson disc sampling · 泊松盘采样

A minimum spacing d imposes ‖pᵢ−pⱼ‖ ≥ d for distinct samples.

A finite rejection budget can leave gaps. Separation alone does not imply uniformity.

## 31 Voronoi · 泰森多边形

Cell i contains points whose distance to site i is no larger than the distance to any other site.

Coincident or equally distant sites produce ties. Outer cells can be unbounded.

## 32 Delaunay triangulation · 德劳内三角剖分

The open circumdisk of each triangle contains no other input site.

Cocircular sites can yield several valid triangulations. Geometric neighbours need not be related in the underlying data.

## 49 Orthographic projection · 正投影

In camera coordinates a front-facing projection takes (x,y,z) to (sx,sy) plus an offset.

Depth affects visibility but does not scale the projected dimensions.

## 50 Perspective projection · 透视投影

For forward depth z > 0, image coordinates are (fx/z,fy/z) plus a principal point.

The map is singular at z = 0. Visibility depends on the near plane.

## Change of coordinates · 坐标变换

If two local frames map into a common space by p = Aᵢxᵢ + bᵢ, a correspondence has residual ‖(A₁x₁+b₁)−(A₂x₂+b₂)‖.

Only quantities expressed in the same frame and units are directly comparable. The formula does not specify which points should correspond.
