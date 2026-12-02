# Path

Draws an arbitrary shape in a [layer](?p=doc/layer) using SVG path data. Supports filled shapes, stroked outlines, and complex curves.

## Attributes

| Attribute      | Type    | Default    | Description |
|----------------|---------|------------|-------------|
| `d`            | string  | —          | **Required.** SVG path data: see [Path data](#path-data) |
| `fill`         | color or `gradient:name` | — | Fill: a color, or a [gradient](?p=xml/schema#gradients) that spans the path's bounding box |
| `stroke`       | color   | —          | Stroke color |
| `fill-rule`    | string  | `nonzero`  | `nonzero` or `evenodd` |
| `stroke-width` | length      | —          | Stroke width |
| `stroke-dash`  | lengths  | —          | Dash pattern: the lengths of the dashes and the gaps in turn, such as `"4pt 2pt"`, or plain numbers in points, `"4 2"` |
| `line-cap`     | string  | `butt`     | `butt` `round` `square` |
| `ocg` | string | — | `print` or `screen`: shown only in print, or only on screen. See [Print and screen content](?p=print-and-screen) |

A `path` has no box, so it does not support `anchor`: the numbers of its
data are points from the top left corner of the page. To fade a path, put it
in a layer with `opacity`.

## Triangle

```xml
<layer opacity="0.8">
  <path d="M 200 100 L 350 300 L 50 300 Z" fill="#1a73e8"/>
</layer>
```

## Arrow shape (stroked)

```xml
<path d="M 40 200 L 200 200 M 180 185 L 200 200 L 180 215"
      stroke="#333333" stroke-width="2pt" line-cap="round"/>
```

## Complex shape with a hole (evenodd fill rule)

```xml
<layer opacity="0.6">
  <path d="M 100 100 L 300 100 L 300 300 L 100 300 Z
           M 150 150 L 250 150 L 250 250 L 150 250 Z"
        fill="#1a73e8" fill-rule="evenodd"/>
</layer>
```

## Path data

`d` is SVG path data, as a design tool writes it. Each command is a letter
followed by its numbers, which are plain, in points, with no unit. The space
after a command's letter can be left out, and so can a space or a comma
before a letter, before a sign, and before a dot when the number before it
already has one: `M10 20L30 40h20v-10c5 0 10 5 10 10z` is the same path as
`M 10 20 L 30 40 L 50 40 L 50 30 C 55 30 60 35 60 40 Z`, and `M1.5.5` is
`M 1.5 0.5`.

| Command | Description |
|---------|-------------|
| `M x y` | Move to. More pairs of numbers after it are lines |
| `L x y` | Line to |
| `H x`   | Horizontal line to |
| `V y`   | Vertical line to |
| `C x1 y1 x2 y2 x y` | Cubic Bézier |
| `S x2 y2 x y` | Cubic Bézier whose first control point mirrors the last one of a `C` or `S` just before it, or is the current point after any other command |
| `Q x1 y1 x y` | Quadratic Bézier |
| `T x y` | Quadratic Bézier whose control point mirrors the one of a `Q` or `T` just before it, or is the current point after any other command, which draws a straight line |
| `Z`     | Close path |

A lowercase command takes its numbers relative to the point before it.
Numbers after a command's own draw it again, without its letter.

Each number is 1,000,000 at most, either side of zero, a relative one as
it is written, whatever point it reaches. See
[Layer, limits](?p=doc/layer#limits).

An arc (`A` or `a`) is an error that names it: draw it with `C` curves. Path
data that can't be read is an error that names the character where it
stops, a number with a unit among it.
