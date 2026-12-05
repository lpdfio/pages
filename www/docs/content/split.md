# Splitting PDFs for print

`split` takes one existing PDF and returns a PDF for each piece of it: a print run of letters cut into a file for each customer, or the signature page of a contract sent apart from the rest. It takes the file as bytes, with its name, and the pages of each piece, and returns the pieces in order. Nothing is laid out. Each page is drawn as it looked, at its own size, as a [merge](?p=merge) draws it, and each piece holds only what its pages use.

It is not a way to edit or read PDFs. The pieces are for the printer, not for the screen, where the original is the better copy.

## Split a PDF

Give `split` the file, a name, which every error about it uses, and its bytes, and a page scope for each piece. The pieces come back in the order of their scopes.

::: sdk js

```javascript
import { readFile, writeFile } from 'node:fs/promises'
import { L } from '@lpdfio/lpdf'

const engine = L.engine()

const [terms, signaturePage] = await engine.split(
    { name: 'contract.pdf', pdf: await readFile('contract.pdf') },
    ['1-4', 'last'],
)
await writeFile('contract-terms.pdf', terms)
await writeFile('contract-signature.pdf', signaturePage)
```
:::

::: sdk python

```python
from pathlib import Path
from lpdf import L, PdfSource

engine = L.engine()

terms, signature_page = engine.split(
    PdfSource(name='contract.pdf', pdf=Path('contract.pdf').read_bytes()),
    ['1-4', 'last'],
)
Path('contract-terms.pdf').write_bytes(terms)
Path('contract-signature.pdf').write_bytes(signature_page)
```
:::

::: sdk java

```java
import io.lpdf.L;
import io.lpdf.PdfSource;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

var engine = L.engine();

List<byte[]> pieces = engine.split(
    new PdfSource().name("contract.pdf").pdf(Files.readAllBytes(Path.of("contract.pdf"))),
    List.of("1-4", "last"));
Files.write(Path.of("contract-terms.pdf"), pieces.get(0));
Files.write(Path.of("contract-signature.pdf"), pieces.get(1));
```
:::

::: sdk dotnet

```csharp
using Lpdf;
using Lpdf.Engine;

var engine = L.Engine();

var pieces = engine.Split(
    new PdfSource { Name = "contract.pdf", Pdf = await File.ReadAllBytesAsync("contract.pdf") },
    ["1-4", "last"]);
await File.WriteAllBytesAsync("contract-terms.pdf", pieces[0]);
await File.WriteAllBytesAsync("contract-signature.pdf", pieces[1]);
```
:::

::: sdk php

```php
<?php
require_once 'vendor/autoload.php';

use Lpdf\Engine\PdfSource;
use Lpdf\L;

$engine = L::engine();

[$terms, $signaturePage] = $engine->split(
    new PdfSource(name: 'contract.pdf', pdf: file_get_contents('contract.pdf')),
    ['1-4', 'last'],
);
file_put_contents('contract-terms.pdf', $terms);
file_put_contents('contract-signature.pdf', $signaturePage);
```
:::

A scope is written as a stamp's `page` is:

| Scope | The pages |
|-------|-----------|
| `3` | Page 3 |
| `2-4` | Pages 2 to 4 |
| `5-last` | Page 5 to the last |
| `1,3,5-last` | Pages 1 and 3, and 5 to the last |
| `first`, `last` | The first page, the last page |
| `odd`, `even` | Pages 1, 3, 5 and so on, or 2, 4, 6 and so on |
| `each` | Every page, in one piece |

`split` blocks as `render` does: in JavaScript it returns a promise and runs on the render worker, with the engine's `timeout` and `maxMemoryMb`; in Python, Java, C# and PHP it returns the pieces on the calling thread. One call makes 10,000 pieces at most.

## Every so many pages

`splitEvery` cuts the file into pieces of the same number of pages, the last one shorter when the pages don't divide: a print run of two-page letters, split every 2 pages, gives a file for each letter. `splitEvery(source, 1)` gives a file for each page, which scopes can't say without knowing the page count. In Python it is `split_every`, and in C# `SplitEvery`.

::: sdk js

```javascript
import { readFile, writeFile } from 'node:fs/promises'
import { L } from '@lpdfio/lpdf'

const engine = L.engine()

const letters = await engine.splitEvery({ name: 'letters.pdf', pdf: await readFile('letters.pdf') }, 2)
for (const [i, letter] of letters.entries()) {
    await writeFile(`letter-${i + 1}.pdf`, letter)
}
```
:::

::: sdk python

```python
from pathlib import Path
from lpdf import L, PdfSource

engine = L.engine()

letters = engine.split_every(PdfSource(name='letters.pdf', pdf=Path('letters.pdf').read_bytes()), 2)
for i, letter in enumerate(letters, start=1):
    Path(f'letter-{i}.pdf').write_bytes(letter)
```
:::

::: sdk java

```java
import io.lpdf.L;
import io.lpdf.PdfSource;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;

var engine = L.engine();

List<byte[]> letters = engine.splitEvery(
    new PdfSource().name("letters.pdf").pdf(Files.readAllBytes(Path.of("letters.pdf"))), 2);
for (int i = 0; i < letters.size(); i++) {
    Files.write(Path.of("letter-" + (i + 1) + ".pdf"), letters.get(i));
}
```
:::

::: sdk dotnet

```csharp
using Lpdf;
using Lpdf.Engine;

var engine = L.Engine();

var letters = engine.SplitEvery(
    new PdfSource { Name = "letters.pdf", Pdf = await File.ReadAllBytesAsync("letters.pdf") }, 2);
for (var i = 0; i < letters.Count; i++)
{
    await File.WriteAllBytesAsync($"letter-{i + 1}.pdf", letters[i]);
}
```
:::

::: sdk php

```php
<?php
require_once 'vendor/autoload.php';

use Lpdf\Engine\PdfSource;
use Lpdf\L;

$engine = L::engine();

$letters = $engine->splitEvery(new PdfSource(name: 'letters.pdf', pdf: file_get_contents('letters.pdf')), 2);
foreach ($letters as $i => $letter) {
    file_put_contents('letter-' . ($i + 1) . '.pdf', $letter);
}
```
:::

## Options of a split

The options are an object in JavaScript and a `SplitOptions` in Python, Java, C# and PHP, the last argument of `split` and `splitEvery`. The names are written in each language's case: `allowSigned` in JavaScript and PHP, `allow_signed` in Python, `AllowSigned` in C#, and `allowSigned(…)` in Java. The options argument is optional, and each option is off by default.

| Option | Values | Default | Description |
|--------|--------|---------|-------------|
| `allowSigned` | `true` `false` | `false` | Split a file that is signed. Its signature is lost, since a signature covers the bytes of its own file, and its visible appearance still prints. Without it, a signed file is an error |
| `allowRestricted` | `true` `false` | `false` | Split a file whose owner password restricts printing or copying. Without it, such a file is an error |

The file is a `PdfSource`, as a merge's files are, with two fields: `name`, the file's name as you want it in errors (`contract.pdf`), and `pdf`, its bytes.

## What a piece holds

Each piece is a PDF of the pages its scope names, drawn as a merge draws them. A page is drawn as a viewer shows it.

- **Pages.** A piece holds its pages in the file's order, each once, whatever order the scope names them in: `3,1,3` gives pages 1 and 3. Pieces may share pages, so `['1-2', '2-3']` gives page 2 in both.
- **Size.** The page has the size it shows at: its crop box, turned by the turn the file gives it.
- **Content.** The page looks as it did: text, images, vectors and transparency are drawn from the file's own content, with its fonts. Nothing is converted or rendered to pixels.
- **What it carries.** A piece holds only the fonts, images and other resources its own pages use, so one page of a long file comes out small, not the size of the whole file.
- **Annotations, form fields and layers.** They are drawn as a merge draws them: an annotation that prints from its stored appearance, a form field as the file stores it, with no form left to fill, and the layers carried over, each on or off as it prints in the file. See [What the merged file holds](?p=merge#what-the-merged-file-holds).
- **Version.** A piece's PDF version is the file's.

What is not on the printed page is left behind: bookmarks, links and named destinations, form fields and their scripts, the document's title, author and other properties, embedded files, and the structure of a tagged PDF. A piece claims no PDF/A, PDF/UA or PDF/X and is not tagged, encrypted or linearized.

## What is refused

A split refuses a file it would print wrong, where it can tell, and pieces it can't make. Each of these is an error, a message that names the file, and the piece and its scope when it is about one, in the error each SDK throws for a render:

| A split that | Error | To split it |
|--------------|-------|-------------|
| Names a page the file doesn't have | `contract.pdf: piece 2 (4-9): the PDF has no page 9: it has 5 pages` | Name pages the file has, or use `last` |
| Has a scope that names no page | `contract.pdf: piece 2 (even): the scope names no page of the PDF, which has 1 page` | Leave that piece out |
| Has a scope that can't be read | `contract.pdf: piece 2 (two): invalid page scope 'two': 'two' is not a number` | Write the scope as the table above does |
| Has no pieces | `contract.pdf: no pieces were given: give split at least one page scope` | Give a scope for each piece |
| Has more than 10,000 pieces | `contract.pdf: split makes 10000 pieces at most, and 12000 were given`, and from `splitEvery` `letters.pdf: split makes 10000 pieces at most, and 1 page a piece makes 12000 of the PDF's 12000 pages` | Split the file in several calls, or with `splitEvery` put more pages in a piece |
| Has a count of pages under 1, or not whole | `contract.pdf: a piece holds a whole number of pages, 1 or more, not 0` | Give 1 or more |
| Is of a file that needs a password to open | `contract.pdf: the PDF needs a password to open, and a split can't open it: remove the password first` | Remove the open password first |
| Is of a file whose owner password restricts printing or copying | `contract.pdf: the owner restricts printing or copying: set the allow-restricted option to split it anyway` | Set `allowRestricted` |
| Is of a signed file | `contract.pdf: the file is signed, and a split can't keep a signature, …` | Set `allowSigned`, which drops the signature |
| Has a page with a form field that has a value and no stored appearance | `contract.pdf: piece 2 (1-2): page 2: the form field 'name' has a value but no stored appearance, so it would print blank: …` | Open the file in a PDF viewer and save it, which stores the appearance |
| Has a page with a form field that has a value, in a form that asks a viewer to redraw its fields | `contract.pdf: piece 2 (1-2): page 2: the form field 'name' has a value, and the form asks a viewer to redraw its fields (NeedAppearances), so the stored appearance may be out of date and would print wrong: …` | Open the file in a PDF viewer and print it to a new PDF, which draws each field as the viewer shows it |
| Is of a file that can't be read, or isn't a PDF | `notes.txt: the file is not a PDF: it doesn't start with %PDF-` | Give the PDF |
| Is of a file with no pages | `contract.pdf: the PDF has no pages` | Give a file with pages |

The scopes are read before the file, so a scope that can't be read is refused at once, whatever the file's size. A page is named by its number in the file, in a piece of every so many pages too.

A file that opens without a password but has an owner password is read as any other: the owner password only restricts what the file allows. An empty signature field is not a signature, and does not need `allowSigned`.

A page whose content streams, when it has several, are more than 256 MiB once decoded together is an error too, and so is an object nested more than 128 levels deep, and a split that runs past the engine's `timeout` or needs more than its `maxMemoryMb`.

## Without a license key

Like a render, a split works without a license key. Each page of each piece gets the Lpdf attribution line, the mark and the name, once, in the page's top-right corner where a render puts its line, drawn over the page's content. The line has no link, since a piece holds no annotation. A free Community key removes it, and [License key](?p=license-key) shows how to set one.

## Which PDFs it reads

`split` reads the PDFs `merge` reads, with the same reader: see [Which PDFs it reads](?p=merge#which-pdfs-it-reads). It is checked on the same files, each split into a piece for each page, and one also by scopes and by every 5 pages. Each piece passes `qpdf --check`, and each page of it renders like the page it comes from.
