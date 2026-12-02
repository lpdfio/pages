# Line

A straight line between two points in a [layer](?p=doc/layer). All four coordinate attributes are required. A `line` has no box, so it does not support `anchor`.

## Attributes

| Attribute      | Type      | Default | Description |
|----------------|-----------|---------|-------------|
| `x1`           | signed length | —       | **Required.** Start X |
| `y1`           | signed length | —       | **Required.** Start Y |
| `x2`           | signed length | —       | **Required.** End X |
| `y2`           | signed length | —       | **Required.** End Y |
| `stroke`       | color     | —       | Line color |
| `stroke-width` | length        | —       | Line thickness |
| `stroke-dash`  | lengths    | —       | Dash pattern: the lengths of the dashes and the gaps in turn, such as `"4pt 2pt"`, or plain numbers in points, `"4 2"` |
| `line-cap`     | string    | `butt`  | `butt` `round` `square` |
| `ocg` | string | — | `print` or `screen`: shown only in print, or only on screen. See [Print and screen content](?p=print-and-screen) |

## Horizontal rule on each page

```xml
<layer page="each">
  <!-- rule 48pt from the bottom, spanning the full Letter width -->
  <line x1="0pt" y1="744pt" x2="612pt" y2="744pt"
        stroke="#e0e0e0" stroke-width="0.5pt"/>
</layer>
```

## Dashed separator

```xml
<line x1="40pt" y1="200pt" x2="572pt" y2="200pt"
      stroke="#aaaaaa" stroke-width="1pt" stroke-dash="6 3"/>
```

## Diagonal accent

```xml
<line x1="0pt" y1="0pt" x2="100pt" y2="100pt"
      stroke="#1a73e8" stroke-width="2pt" line-cap="round"/>
```
