# Recursion and scale · 分形与递归

## 33 Quadtree · 四叉树

A split produces four rectangular children. A fully expanded depth d has 4ᵈ leaves.

Adaptive subdivision can use fewer leaves. Duplicate points may never separate by subdivision.

## 41 L-system · 林登迈尔系统

A parallel rewrite replaces each symbol in the current word using a production rule. A separate map assigns geometry to symbols.

The same word can have different geometric interpretations. Word length can grow exponentially.

## 42 Binary subdivision · 二分递归

A parent span L can split into pL and (1−p)L, 0 < p < 1.

Absolute gaps reduce the span available at each level.

## 43 Iterated function system · 迭代函数系统

A finite family of contraction maps Fᵢ generates successive sets Sₙ₊₁ = ⋃ᵢ Fᵢ(Sₙ).

The visible construction has finite depth. Overlapping images affect how much distinct detail survives.
