# Field

Creates an interactive PDF form element. Fields are only active in PDF viewers that support AcroForm (Adobe Acrobat, most desktop viewers).

## Attributes

| Attribute    | Type    | Default | Description |
|--------------|---------|---------|-------------|
| `type`       | string  | —       | **Required.** `text` `checkbox` `dropdown` `radio` `button` |
| `name`       | string  | —       | **Required.** Field name in the PDF form. A radio button's form field is its `group`, so its `name` names it in errors only |
| `value`      | string  | —       | A text field's or a dropdown's default value, drawn in the field (see [Value](#value)). **Required** on a radio button: what the form sends when it is chosen. On a checkbox: what the form sends when it is checked, `Yes` without one. `Off` is an error on both: a PDF keeps it for the unchecked state |
| `label`      | string  | —       | A push button's caption. An error on the other kinds, which draw no label: write a `text` beside them |
| `options`    | string  | —       | Comma-separated options for `dropdown` |
| `group`      | string  | —       | **Required** on a radio button: the name the buttons of one choice share (see [Radio group](#radio-group)) |
| `checked`    | boolean | false   | Initial checked state (checkbox/radio) |
| `required`   | boolean | false   | Mark field as required |
| `readonly`   | boolean | false   | Prevent editing |
| `max-len`    | integer | —       | Maximum text length |
| `action-url` | URL     | —       | A push button's target: pressing it posts the form's fields to the URL as a web form (see [Submit](#submit)) |
| `width`      | token/length | —      | Field width |
| `height`     | token/length | —      | Field height: a length, or a name from the `height` row of [tokens](?p=xml/schema#tokens) |
| `background` | color   | —       | Background color; a push button's is blue without one. Not on a radio button |
| `border`     | string  | —       | Border: `"1pt #cccccc"`, a width and a color. Not on a radio button |
| `ocg` | string | — | `screen`: shown only on screen. `print` is an error: a field in print content could be filled nowhere. See [Print and screen content](?p=print-and-screen#links-and-form-fields) |

## Font

A field's text is set in the font around it, as a text's is: the `font` of the document, or of a box around the field. With no font set it is Helvetica.

What a user types into a text field is drawn in that font, so the font of a text field that is not `readonly` is written into the PDF whole, not as the subset of glyphs the document uses. That adds at most the size of the font file. A checkbox, a radio button, a dropdown, a push button and a `readonly` field keep the subset with the characters they show.

A [PDF/A](?p=pdfa) file embeds every font, so a form in it needs a font declared in `assets` and set on the document: the fields then take it with nothing more to write. A push button (`type="button"`) is the one kind PDF/A refuses.

## Value

The `value` of a text field and the selected value of a dropdown are drawn in the field itself, so a viewer shows them at once, before the field has focus. The text is black, in the field's font, from the left edge inside the border, and its size fits the field's height: 55% of it, and never under 6pt, so a taller field has larger text. A value longer than the field is cut off at its border. A viewer that lets the user type picks its own size once the field has focus.

## Submit

A push button with an `action-url` posts the form's fields to that URL when
it is pressed, as a web form (`application/x-www-form-urlencoded`), the way
an HTML form posts: each field under its `name`, a radio group under its
`group`, a checked checkbox with its `value` (`Yes` without one), and a
checkbox that isn't checked left out.

Acrobat reads the server's answer as FDF (`application/vnd.fdf`). An HTML
page or an empty answer makes it show an error, though the fields have
arrived.

## Text form

```xml
<column gap="m">
  <column gap="xs">
    <text font-size="xs" color="#666666">Full name</text>
    <field type="text" name="full_name" width="xl" height="24pt"/>
  </column>
  <column gap="xs">
    <text font-size="xs" color="#666666">Email</text>
    <field type="text" name="email" width="xl" height="24pt"/>
  </column>
  <field type="button" name="submit" label="Submit" action-url="https://example.com/submit"/>
</column>
```

## Checkbox

```xml
<row align="center" gap="s">
  <field type="checkbox" name="agree" value="yes"/>
  <text font-size="s" width="fill">I agree to the terms and conditions</text>
</row>
```

## Dropdown

```xml
<field type="dropdown" name="country"
       options="United States,Canada,United Kingdom,Australia"
       width="l" height="24pt"/>
```

## Radio group

The buttons of one choice share a `group`, and the group is the field the
form holds, with the value of the button chosen. Each button has a `value`,
which is what the form sends when it is chosen. A radio button with no
`group`, no `value` or the value `Off` is an error. `required` or `readonly`
on any button of a group makes the whole group required or read-only, as
`required` on one radio button of a group does in HTML. A radio button is
drawn as a circle, so `background` and `border` on one are errors.

```xml
<column gap="xs">
  <row align="center" gap="s">
    <field type="radio" name="plan" group="plan" value="basic" checked="true"/>
    <text font-size="s" width="fill">Basic</text>
  </row>
  <row align="center" gap="s">
    <field type="radio" name="plan" group="plan" value="pro"/>
    <text font-size="s" width="fill">Pro</text>
  </row>
</column>
```
