# Installation

Lpdf generates PDF from XML, or from code that builds the same document. One engine runs in every SDK, so the output is identical on every platform. It is compiled to WebAssembly for the JavaScript SDK, to a WASI binary for the Python, Java, C#, and PHP SDKs (Java runs it compiled to JVM classes), and to a native library for PHP on Linux.

The examples in these docs are XML, and they work in every language: pass the XML to `render`, as under *Create PDF* below. Most examples also show the same document built in code, in a tab for each language, as under *Create PDF with code*. The builders are the same in every language: the same elements, the same attributes under the schema's names, and the same constants, written in each language's own case (`fontSize` in JavaScript, Java and PHP, `font_size` in Python, `FontSize` in C#).

## Install an SDK

::: sdk js

## Requirements

- Node.js 20 or later
- No external runtime dependencies — the WASM engine is bundled in the package

## Install

```bash
npm install @lpdfio/lpdf
```

## Create PDF

```javascript
import { L } from '@lpdfio/lpdf'
import { writeFileSync } from 'node:fs'

const xml = `<lpdf version="1">
  <document size="A4">
    <section>
      <layout margin="48pt">
        <column gap="m">
          <text font-size="xl">Hello, world</text>
          <text>This PDF was made with Lpdf.</text>
        </column>
      </layout>
    </section>
  </document>
</lpdf>`

const engine = L.engine()

engine.render(xml).then((pdf) => writeFileSync('hello.pdf', pdf))
```

`render` returns a promise. The example is an ES module: save it as `hello.mjs`, or set `"type": "module"` in `package.json`. CommonJS loads the package with `require` and gets the same classes:

```javascript
const { L } = require('@lpdfio/lpdf')
```

From 0.28.1 the package loads either way. Earlier versions load with `require` only: an `import` of `@lpdfio/lpdf` fails with `ERR_PACKAGE_PATH_NOT_EXPORTED`. To render a file, read it into a string and pass that to `render`.

## Create PDF with code

The same document, built with `L` instead of written as XML. `render` takes either one and makes the same PDF.

```javascript
import { L, NoAttr } from '@lpdfio/lpdf'
import { writeFileSync } from 'node:fs'

const doc = L.document({ size: 'A4' }, [
    L.section(NoAttr, [
        L.layout({ margin: '48pt' }, [
            L.column({ gap: 'm' }, [
                L.text({ fontSize: 'xl' }, ['Hello, world']),
                L.text(NoAttr, ['This PDF was made with Lpdf.']),
            ]),
        ]),
    ]),
])

const engine = L.engine()

engine.render(doc).then((pdf) => writeFileSync('hello.pdf', pdf))
```

## Versioning

The first two numbers are the Lpdf engine, and the last number counts changes to this package only. `0.22.3` runs engine `0.22`. Every engine release publishes all SDKs at `X.Y.0`, so the same `X.Y` means the same engine in every language. To stay on one engine and still get package fixes, use a tilde range in `package.json`:

```json
"@lpdfio/lpdf": "~0.22.0"
```

:::

::: sdk python

## Requirements

- Python 3.11 or later, on Linux (x86_64 or aarch64, glibc or musl), macOS (x86_64 or arm64) or Windows (x64 or arm64)
- Nothing else: the engine runs inside Python on the [`wasmtime`](https://pypi.org/project/wasmtime/) package, which pip installs with the SDK

## Install

```bash
pip install lpdfio-lpdf
```

## Create PDF

```python
from pathlib import Path
from lpdf import L

xml = """<lpdf version="1">
  <document size="A4">
    <section>
      <layout margin="48pt">
        <column gap="m">
          <text font-size="xl">Hello, world</text>
          <text>This PDF was made with Lpdf.</text>
        </column>
      </layout>
    </section>
  </document>
</lpdf>"""

engine = L.engine()
pdf = engine.render(xml)
Path('hello.pdf').write_bytes(pdf)
```

To render a file, read it into a string with `Path('document.xml').read_text()` and pass that to `render`.

## Create PDF with code

The same document, built with `L` instead of written as XML. `render` takes either one and makes the same PDF.

```python
from pathlib import Path
from lpdf import L, NoAttr, DocumentAttr, LayoutAttr, ColumnAttr, TextAttr

doc = L.document(DocumentAttr(size='A4'), [
    L.section(NoAttr, [
        L.layout(LayoutAttr(margin='48pt'), [
            L.column(ColumnAttr(gap='m'), [
                L.text(TextAttr(font_size='xl'), ['Hello, world']),
                L.text(NoAttr, ['This PDF was made with Lpdf.']),
            ]),
        ]),
    ]),
])

engine = L.engine()
pdf = engine.render(doc)
Path('hello.pdf').write_bytes(pdf)
```

An attribute class takes its attributes as keyword arguments, `TextAttr(font_size='xl')`, and raises a `TypeError` for positional ones, so an attribute added in a later version never changes what a call sets.

## Threads

A render releases the GIL, so renders on threads run in parallel: use a thread pool, or `asyncio.to_thread` in async code. The first render of a process compiles the engine, which takes a few hundred milliseconds, and the renders after it share it.

## Versioning

The first two numbers are the Lpdf engine, and the last number counts changes to this package only. `0.22.3` runs engine `0.22`. Every engine release publishes all SDKs at `X.Y.0`, so the same `X.Y` means the same engine in every language. To stay on one engine and still get package fixes:

```bash
pip install "lpdfio-lpdf~=0.22.0"
```

:::

::: sdk java

## Requirements

- Java 17 or later
- No native code: the engine is compiled to JVM classes inside the jar, and runs on [Endive](https://github.com/bytecodealliance/endive), a WebAssembly runtime written in Java, which Maven or Gradle installs with the SDK

## Install

Maven, with the newest version on [Maven Central](https://central.sonatype.com/artifact/io.lpdf/lpdf) in place of `VERSION`:

```xml
<dependency>
  <groupId>io.lpdf</groupId>
  <artifactId>lpdf</artifactId>
  <version>VERSION</version>
</dependency>
```

Gradle:

```kotlin
implementation("io.lpdf:lpdf:VERSION")
```

## Create PDF

```java
import io.lpdf.L;
import java.nio.file.Files;
import java.nio.file.Path;

public class Hello {
    public static void main(String[] args) throws Exception {
        var xml = """
            <lpdf version="1">
              <document size="A4">
                <section>
                  <layout margin="48pt">
                    <column gap="m">
                      <text font-size="xl">Hello, world</text>
                      <text>This PDF was made with Lpdf.</text>
                    </column>
                  </layout>
                </section>
              </document>
            </lpdf>
            """;

        var engine = L.engine();
        byte[] pdf = engine.render(xml);
        Files.write(Path.of("hello.pdf"), pdf);
    }
}
```

To render a file, read it into a string with `Files.readString(Path.of("document.xml"))` and pass that to `render`.

## Create PDF with code

The same document, built with `L` instead of written as XML. `render` takes either one and makes the same PDF.

```java
import io.lpdf.*;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import static io.lpdf.L.NoAttr;

public class Hello {
    public static void main(String[] args) throws Exception {
        var doc = L.document(new DocumentAttr().size("A4"), List.of(
            L.section(NoAttr, List.of(
                L.layout(new LayoutAttr().margin("48pt"), List.of(
                    L.column(new ColumnAttr().gap("m"), List.of(
                        L.text(new TextAttr().fontSize("xl"), List.of("Hello, world")),
                        L.text(NoAttr, List.of("This PDF was made with Lpdf."))
                    ))
                ))
            ))
        ));

        var engine = L.engine();
        byte[] pdf = engine.render(doc);
        Files.write(Path.of("hello.pdf"), pdf);
    }
}
```

An attribute class sets each attribute with a method of its name, `new TextAttr().fontSize("xl")`, which returns the object, so the calls chain. Each method takes the attribute's type, such as `bold(true)` or `cols(3)`, so a value of another type doesn't compile.

## Threads

`render` runs on the caller's thread and returns the PDF's bytes. An engine can be shared by every thread: each render runs in an instance of the engine of its own, so renders on several threads run in parallel.

## Versioning

The first two numbers are the Lpdf engine, and the last number counts changes to this package only. `0.33.2` runs engine `0.33`. Every engine release publishes all SDKs at `X.Y.0`, so the same `X.Y` means the same engine in every language. To stay on one engine and still get package fixes, use a version range:

```xml
<dependency>
  <groupId>io.lpdf</groupId>
  <artifactId>lpdf</artifactId>
  <version>[0.33.0,0.34.0)</version>
</dependency>
```

Gradle takes the same range: `implementation("io.lpdf:lpdf:[0.33.0,0.34.0)")`.

:::

::: sdk dotnet

## Requirements

- .NET 8 or later
- No external runtime dependencies — the Wasmtime runtime and the WASI binary are bundled in the package

## Install

```bash
dotnet add package Lpdfio.Lpdf
```

## Create PDF

```csharp
using Lpdf;

var xml = """
    <lpdf version="1">
      <document size="A4">
        <section>
          <layout margin="48pt">
            <column gap="m">
              <text font-size="xl">Hello, world</text>
              <text>This PDF was made with Lpdf.</text>
            </column>
          </layout>
        </section>
      </document>
    </lpdf>
    """;

var engine = L.Engine();
var pdf = engine.Render(xml);
await File.WriteAllBytesAsync("hello.pdf", pdf);
```

To render a file, read it into a string with `File.ReadAllTextAsync` and pass that to `Render`.

`Render` runs on the caller's thread and returns the PDF's bytes. To render on another thread, write `await Task.Run(() => engine.Render(xml))`.

## Create PDF with code

The same document, built with `L` instead of written as XML. `Render` takes either one and makes the same PDF.

```csharp
using Lpdf;
using static Lpdf.L;

var doc = L.Document(new() { Size = "A4" }, [
    L.Section(NoAttr, [
        L.Layout(new() { Margin = "48pt" }, [
            L.Column(new() { Gap = "m" }, [
                L.Text(new() { FontSize = "xl" }, ["Hello, world"]),
                L.Text(NoAttr, ["This PDF was made with Lpdf."]),
            ]),
        ]),
    ]),
]);

var engine = L.Engine();
var pdf = engine.Render(doc);
await File.WriteAllBytesAsync("hello.pdf", pdf);
```

## Versioning

The first two numbers are the Lpdf engine, and the last number counts changes to this package only. `0.22.3` runs engine `0.22`. Every engine release publishes all SDKs at `X.Y.0`, so the same `X.Y` means the same engine in every language. To stay on one engine and still get package fixes, use a version range:

```xml
<PackageReference Include="Lpdfio.Lpdf" Version="[0.22.0,0.23.0)" />
```

:::

::: sdk php

## Requirements

- PHP 8.2 or later, with the DOM extension (`ext-dom`; on Debian and Ubuntu it is the `php-xml` package)
- Composer
- One of the two ways the SDK runs the engine, which it picks itself (*How PHP runs the engine* below):
  - The native library in the package, through PHP's FFI extension (`ext-ffi`): on Linux with glibc 2.17 or newer, on x86_64 or arm64. A web server needs `ffi.enable=true` in php.ini; the command line allows FFI as it is.
  - The [`wasmtime`](https://wasmtime.dev) command-line tool on your `PATH`, which runs the bundled WASI binary: everywhere else, such as macOS, Windows and Alpine, and where FFI isn't allowed. On Linux and macOS, where PHP's user can't write its home, as `www-data` under PHP-FPM, it also needs PHP's POSIX extension (`ext-posix`), for the SDK's cache folder.

## Install

```bash
composer require lpdfio/lpdf
```

## Create PDF

```php
<?php
require_once 'vendor/autoload.php';

use Lpdf\L;

$xml = <<<'XML'
<lpdf version="1">
  <document size="A4">
    <section>
      <layout margin="48pt">
        <column gap="m">
          <text font-size="xl">Hello, world</text>
          <text>This PDF was made with Lpdf.</text>
        </column>
      </layout>
    </section>
  </document>
</lpdf>
XML;

$engine = L::engine();
$pdf = $engine->render($xml);
file_put_contents('hello.pdf', $pdf);
```

To render a file, read it into a string with `file_get_contents` and pass that to `render`.

## Create PDF with code

The same document, built with `L` instead of written as XML. `render` takes either one and makes the same PDF.

```php
<?php
require_once 'vendor/autoload.php';

use Lpdf\Kit\DocumentAttr;
use Lpdf\Kit\LayoutAttr;
use Lpdf\L;
use Lpdf\Layout\ColumnAttr;
use Lpdf\Layout\TextAttr;
use const Lpdf\NoAttr;

$doc = L::document(new DocumentAttr(size: 'A4'), [
    L::section(NoAttr, [
        L::layout(new LayoutAttr(margin: '48pt'), [
            L::column(new ColumnAttr(gap: 'm'), [
                L::text(new TextAttr(fontSize: 'xl'), ['Hello, world']),
                L::text(NoAttr, ['This PDF was made with Lpdf.']),
            ]),
        ]),
    ]),
]);

$engine = L::engine();
$pdf = $engine->render($doc);
file_put_contents('hello.pdf', $pdf);
```

An attribute class takes its attributes as named arguments, `new TextAttr(fontSize: 'xl')`. Positional arguments aren't supported: the parameters follow the schema's order, so an attribute added in a later version can move them.

## How PHP runs the engine

The package carries the engine twice: a native library, which PHP loads through its FFI extension and calls in its own process, and the WASI binary, which the `wasmtime` program runs in a process of its own for each render. `L::engine()` renders with the native library where it loads, and with `wasmtime` otherwise, and `$engine->runner()` says which one renders: `ffi` or `wasm`. Both make the same PDF.

| | Native library (`ffi`) | wasmtime (`wasm`) |
|---|---|---|
| Runs on | Linux with glibc 2.17 or newer, x86_64 and arm64 | Wherever wasmtime runs |
| Needs | The FFI extension, and `ffi.enable=true` under a web server | The `wasmtime` program on `PATH` |
| Each render | A call in PHP's own process | A process of its own, which adds about 20 ms |
| Sandbox | None: the engine has the rights of the PHP process | WebAssembly's: no files, no network |

The native library loads where PHP has the FFI extension, which the official Docker images leave out (`docker-php-ext-install ffi`, with `libffi-dev`), and where `ffi.enable` allows it. Its default, `preload`, allows FFI on the command line only, so PHP-FPM and Apache's PHP module need `ffi.enable=true` in php.ini. Alpine's C library, musl, isn't supported: there the SDK renders with `wasmtime`.

`wasmtime` compiles the engine to native code at the first render and keeps it for the renders after, in a folder of the SDK's: `lpdf-wasmtime-<uid>` in PHP's temp directory, `sys_get_temp_dir()`, made with mode 0700 where it is missing. This way the SDK renders under PHP-FPM too, where PHP runs as `www-data`, whose home wasmtime can't write. `wasmCacheDir` on the engine sets another folder. wasmtime runs what the folder holds without checking it, so the SDK uses a folder only where it is a directory, not a link, that PHP's user owns and group and others can't open, which it tells through PHP's POSIX extension (`ext-posix`). It checks that folder only, not those above it, so put a `wasmCacheDir` inside a folder only PHP's user can write. Most PHP builds have the extension; Alpine packages it apart, such as `php83-posix`, and Windows has none, so there the SDK uses no folder. Where it uses none, wasmtime keeps the engine in its own default place, in the user's home or, on Windows, profile, and where it can't create that either, the render throws an `EngineException` that says why and what to do: set `wasmCacheDir`, load the POSIX extension where it is missing, or on Windows let PHP's user write its profile.

`runner` on the engine picks how: `auto`, the default, chooses as above; `ffi` renders with the native library only, and throws an `EngineException` that names what stands in the way where it can't load; `wasm` renders with `wasmtime` only. For an app that renders templates, fonts or images its own users upload, `wasm` keeps the engine in WebAssembly's sandbox. `libPath` loads the native library from another path.

```php
<?php
require_once 'vendor/autoload.php';

use Lpdf\Engine\EngineOptions;
use Lpdf\L;

$engine = L::engine(new EngineOptions(runner: 'ffi'));
echo $engine->runner(); // ffi, or an EngineException that says why not
```

The time limit and the memory cap below hold through both, with the differences their PHP notes give, and the engine's memory is outside PHP's `memory_limit` either way. Through the native library, a fault the engine can't catch, such as running out of memory before its cap stops it, ends PHP's process; through `wasmtime` it ends the `wasmtime` process, and the render throws an `EngineException`.

## Versioning

The first two numbers are the Lpdf engine, and the last number counts changes to this package only. `0.22.3` runs engine `0.22`. Every engine release publishes all SDKs at `X.Y.0`, so the same `X.Y` means the same engine in every language. To stay on one engine and still get package fixes:

```bash
composer require lpdfio/lpdf:~0.22.0
```

:::

## Command line

The npm package has a command, `lpdf`, that renders a document to PDF and writes its code. It needs Node.js 20 or later, whatever language your app is in. `npx` runs it with no install, and `npm install -g @lpdfio/lpdf` puts `lpdf` on the `PATH`:

```bash
npx @lpdfio/lpdf convert --input invoice.xml --data invoice.json --output invoice.pdf
npx @lpdfio/lpdf codegen --input invoice.xml --target dotnet --output Invoice.cs
```

`convert` renders an XML file, a Markdown file, or each XML file of a folder:

| Option | What it takes |
|---|---|
| `--input` | An XML file, a Markdown file, or a folder |
| `--output` | The PDF, or a folder for a folder. Without it, the PDF of a file goes to the command's output |
| `--data` | A JSON file the document's `data-*` attributes read ([Data binding](?p=data/binding)); not with a folder |
| `--template` | An XML file a Markdown file is rendered in ([Markdown](?p=doc/markdown)) |
| `--license` | The license key, or set `LPDF_LICENSE_KEY` ([License key](?p=license-key)) |
| `--skip-encryption` | Render a document whose `<output>` asks for encryption without it. The command takes no passwords, which would show to anyone on the machine ([Encryption](?p=encryption)) |

The fonts, images, files, color profiles and Markdown styles a document names with `src` are read relative to the document, and the images of a Markdown file relative to it. In a folder, a document that fails is skipped with its error, and the others are rendered.

A document whose `<output>` asks for PDF/A, PDF/UA or PDF/X is dated the time it renders, to the second in UTC, as the file must carry its date ([PDF/A, the date](?p=pdfa#the-date)). Any other is left undated, so the same input gives the same bytes.

`codegen` writes the code that builds the same document, as under *Create PDF with code*:

| Option | What it takes |
|---|---|
| `--input` | An XML file |
| `--target` | `js`, `python`, `java`, `dotnet` or `php` |
| `--output` | The file. Without it, the code goes to the command's output |
| `--indent` | `2` or `4` spaces; 4 by default |

The [Agent skill](?p=agent-skill) has an AI coding agent render with this command, look at the PDF and fix what it finds.

## JavaScript in a browser

The JavaScript SDK renders in a web page through its browser entry, `@lpdfio/lpdf/browser`. Serve the engine, `lpdf_bg.wasm` from the package's `dist/wasm` folder, as a file of the site, and give its URL to `initLpdf` with the license key:

```javascript
import { initLpdf } from '@lpdfio/lpdf/browser'

const lpdf = await initLpdf('/assets/lpdf_bg.wasm', licenseKey)

const font = await fetch('/fonts/inter.ttf')
lpdf.loadFont('inter', new Uint8Array(await font.arrayBuffer()))

const pdf = await lpdf.render(xml)
```

What `initLpdf` returns has `render`, `stamp`, `merge`, `split`, `splitEvery` and `checkLicenseKey`, as the engine has in Node.js, and `loadFont`, `loadImage`, `loadFile`, `loadProfile` and `loadMarkdownStyles`. Its third argument takes the engine's options, `timeout` and `maxMemoryMb`, as below. Renders, stamps, merges and splits run one at a time on a Web Worker, so the page stays responsive. The worker starts from a `blob:` URL: a page with a Content-Security-Policy allows `blob:` in `worker-src`, and `'wasm-unsafe-eval'` in its `script-src`, or its `default-src` where it sets no `script-src`, for the engine `initLpdf` compiles.

Two things differ from Node.js:

- A browser reads no `src`. A font, an image, a file and a press profile come from the `load` methods, called before the render, under the name or the `ref` the document gives them, and a file of Markdown rules under the `src` that names it in `markdown-styles`.
- It has none of the builders (`L`, `LChart`, `LMarkdown`), no `CanvasTransform`, no `LCrossIndustryInvoice` and no `toXml`. `render` takes the XML of a document, or a `PdfDocument` tree made elsewhere.

## Time limit

A render stops after 5 seconds with the SDK's render error, which names the limit: `The render timed out after 5 seconds.` A stamp, a merge and a split stop at the same limit, with the error naming them: `The split timed out after 5 seconds.` A PDF renders in milliseconds, so a render that runs that long is a document far larger than usual or a fault in the engine, and stopping it frees the thread or the process it held. `timeout` on the engine sets another limit, in seconds, and `timeout: 0` sets none. A render stopped at its limit leaves the engine as it was, and the next render runs as usual.

::: sdk js

```javascript
import { L } from '@lpdfio/lpdf'

const engine = L.engine({ timeout: 60 })
```

A render runs on a worker thread, one at a time, so it doesn't hold up the event loop. At its limit the render rejects with an `LpdfRenderError`, the worker is stopped, and the next render starts a new one. In the browser, `initLpdf(wasmUrl, licenseKey, { timeout: 60 })` takes the same option, and renders run on a Web Worker started from a `blob:` URL: a page with a Content-Security-Policy allows `blob:` in `worker-src`, and `'wasm-unsafe-eval'` in its `script-src`, or its `default-src` where it sets no `script-src`, for the engine `initLpdf` compiles.
:::

::: sdk python

```python
from lpdf import EngineOptions, L

engine = L.engine(EngineOptions(timeout=60))
```

At its limit the render raises an `EngineException`. Renders on other threads go on.
:::

::: sdk java

```java
import io.lpdf.EngineOptions;
import io.lpdf.L;

var engine = L.engine(new EngineOptions().timeout(60));
```

At its limit the engine interrupts the thread the render runs on, and the render throws an `EngineException`. Renders on other threads go on.
:::

::: sdk dotnet

```csharp
using Lpdf;
using Lpdf.Engine;

var engine = L.Engine(new EngineOptions { Timeout = 60 });
```

At its limit the render throws an `EngineException`. Renders on other threads go on.
:::

::: sdk php

```php
<?php
require_once 'vendor/autoload.php';

use Lpdf\Engine\EngineOptions;
use Lpdf\L;

$engine = L::engine(new EngineOptions(timeout: 60));
```

At its limit the render throws an `EngineException`. Through `wasmtime` its process is stopped. Through the native library the engine stops the render itself, at its next check: a step the engine hands to a library, such as reading the XML, subsetting a font or compressing an image, finishes first, so a render can run past its limit by that step's time.
:::

## Memory limit

A render may allocate 1024 MB, which holds thousands of pages of text and tables. One that needs more stops with the SDK's render error, which names the cap: `the render needs more memory than its cap of 1024 MB: raise the cap in the engine's options, or render the document in smaller parts`. What counts is what the render allocates, the data it binds included. In the Python, Java, C# and PHP SDKs the fonts, images and files sent with a render count too; in JavaScript what is loaded on the engine before the render doesn't. There is no limit on the size of the XML or of a document built in code. `maxMemoryMb` on the engine sets another cap, a whole number of megabytes from 1 to 4096: lower in a small container, higher for a big document on a machine with the memory for it. 4096 is the most the engine can address as a 32-bit WebAssembly module, and PHP's native library keeps the same range. A stamp, a merge and a split have the same cap, and their error names them: `contract.pdf: the split needs more memory than its cap of 1024 MB: raise the cap in the engine's options, or split fewer pages at a time`. A render stopped at its cap leaves the engine as it was, and the next render runs as usual.

If the engine crashes, by a fault in it or a render that runs out of memory before its cap stops it, the render fails with the same message in every SDK: `The engine crashed during the render. This is a bug in Lpdf, or the render ran out of memory before its cap stopped it: please report it with the document at https://github.com/lpdfio/lpdf/issues.` A stamp, a merge and a split that crash name themselves and ask for their PDFs: `The engine crashed during the split. This is a bug in Lpdf, or the split ran out of memory before its cap stopped it: please report it with the PDF at https://github.com/lpdfio/lpdf/issues.` The next render runs on a fresh engine. PHP's native library is the exception, below.

::: sdk js

```javascript
import { L } from '@lpdfio/lpdf'

const engine = L.engine({ maxMemoryMb: 2048 })
```

Past the cap the render rejects with an `LpdfRenderError`. In the browser, `initLpdf(wasmUrl, licenseKey, { maxMemoryMb: 2048 })` takes the same option. After a crash the error's `cause` holds the engine's own error, and the worker is replaced for the next render.
:::

::: sdk python

```python
from lpdf import EngineOptions, L

engine = L.engine(EngineOptions(max_memory_mb=2048))
```

Past the cap the render raises an `EngineException`. After a crash it is raised from the engine's trap.
:::

::: sdk java

```java
import io.lpdf.EngineOptions;
import io.lpdf.L;

var engine = L.engine(new EngineOptions().maxMemoryMb(2048));
```

Past the cap the render throws an `EngineException`. The engine's memory is part of the JVM's heap, so a render that fills the heap before it reaches the cap throws an `EngineException` too, which says so: give the JVM more heap with `-Xmx`, or set a lower cap. After a crash the exception's cause is the engine's trap.
:::

::: sdk dotnet

```csharp
using Lpdf;
using Lpdf.Engine;

var engine = L.Engine(new EngineOptions { MaxMemoryMb = 2048 });
```

Past the cap the render throws an `EngineException`. After a crash its `InnerException` is the engine's trap.
:::

::: sdk php

```php
<?php
require_once 'vendor/autoload.php';

use Lpdf\Engine\EngineOptions;
use Lpdf\L;

$engine = L::engine(new EngineOptions(maxMemoryMb: 2048));
```

Past the cap the render throws an `EngineException`. Through `wasmtime`, after a crash its previous exception holds what `wasmtime` reported. Through the native library, a fault the engine catches throws the same message, its previous exception holding the engine's own, and the next render runs as usual. A render that runs out of memory before its cap stops it ends PHP's process instead, and nothing is thrown: under PHP-FPM the request fails and FPM starts a new worker. Where a render could need more memory than the machine has, keep `maxMemoryMb` below it, or render with `wasm`.
:::

## Images and fonts

An image or a font that comes from a file is declared in `assets` with a `src` path. The SDK reads the file from the machine that renders the PDF, so a relative path is relative to the working directory: JavaScript, Python and PHP on their own, Java and C# only through the engine's `SrcFallback` (`srcFallback` in Java), as under [Attachments](?p=attachments). The engine does not fetch URLs or read data URIs. An image file the SDK cannot read is an error, and a font file it cannot read falls back to Helvetica without one. To supply the bytes yourself, call `loadImage(name, bytes)` or `loadFont(name, bytes)` on the engine and leave `src` out.

Asset names use lowercase letters, digits, and `-`, and start with a letter: `logo`, `serif-bold`.

## Constants

A document built in code can name each word an attribute takes as a constant. Every closed enumeration of the schema has one in each SDK, but for the words that stand beside a length (below). A constant is named as the schema names its type, with a member for each word in the language's case:

| JavaScript and C# | PHP | Python and Java | The word |
|---|---|---|---|
| `Orientation.Landscape` | `Orientation::Landscape` | `Orientation.LANDSCAPE` | `landscape` |
| `Paginate.KeepNext` | `Paginate::KeepNext` | `Paginate.KEEP_NEXT` | `keep-next` |
| `PdfALevel.Level2a` | `PdfALevel::Level2a` | `PdfALevel.LEVEL_2A` | `2a` |

A constant is its word, so `Orientation.Landscape` and `'landscape'` are the same value, and the PDF is the same. A word that starts with a digit takes the last word of its constant's name in front, since no language accepts a name that starts with one: `Level2a` in `PdfALevel`, `Part1` in `PdfUaPart`, `Version4` in `PdfXVersion` and `Level0` to `Level8` in `Pdf417EcLevel`.

In JavaScript the constants are exported by the package, `import { Orientation } from '@lpdfio/lpdf'`, in Python by `lpdf`, `from lpdf import Orientation`, and in Java by `io.lpdf`, which `import io.lpdf.*;` brings in. In C# and PHP each is in the namespace of the elements that take it, `Lpdf.Layout`, `Lpdf.Canvas`, `Lpdf.Kit` or `Lpdf.Engine`, and in `Lpdf.Shared` where more than one place takes it: `using Lpdf.Layout;` in C#, `use Lpdf\Layout\Paginate;` in PHP. The code tabs of these docs show the imports of each example.

| Constant | Members | For |
|---|---|---|
| `Align` | Start, Center, End | `align` of a cell; `align` and `justify` of a stamp |
| `Anchor` | TopLeft, TopCenter, TopRight, CenterLeft, Center, CenterRight, BottomLeft, BottomCenter, BottomRight | `anchor` of a layer shape, a `text-at`, an `img-at` and a `barcode-at`, and of a stamp |
| `BarcodeType` | Qr, Code128, Ean13, Code39, Ean8, Upca, Datamatrix, Pdf417, Gs1128, Gs1Datamatrix | `type` of a barcode |
| `BoxAlign` | Start, Center, End, Stretch | `align` of a column and a row |
| `BoxJustify` | Start, Center, End, Between | `justify` of a column and a row |
| `BuiltinFont` | Courier, CourierBold, CourierOblique, CourierBoldOblique, Helvetica, HelveticaBold, HelveticaOblique, HelveticaBoldOblique, TimesRoman, TimesBold, TimesItalic, TimesBoldItalic, Symbol, ZapfDingbats | `core` of a font |
| `CaptureMode` | First, Last | `capture-mode` of a text |
| `ChartDirection` | Vertical, Horizontal | `direction` of a chart |
| `ChartLegend` | Bottom, Top, Right, None | `legend` of a chart |
| `ChartType` | Bar, Line, Area, Pie, Donut, Sparkline | `type` of a chart |
| `CellVAlign` | Top, Middle, Bottom | `valign` of a cell |
| `Cipher` | Aes256, Rc4128 | `encrypt` of the output |
| `ColumnFill` | Auto, Balance | `column-fill` of a section |
| `DividerDirection` | Horizontal, Vertical | `direction` of a divider |
| `FieldType` | Text, Checkbox, Dropdown, Radio, Button | `type` of a field |
| `FileRelationship` | Source, Data, Alternative, Supplement, Unspecified | `relationship` of a file |
| `FillRule` | Nonzero, Evenodd | `fill-rule` of a path |
| `FootnoteCounter` | Page, Section, Document | `footnote-counter` of a document and a section |
| `GradientType` | Linear, Radial | `type` of a gradient |
| `Grow` | Width, Height, WidthHeight | `grow` of a section |
| `LineCap` | Butt, Round, Square | `line-cap` of a line and a path |
| `ListBullet` | Disc, Circle, Square, Dash | `bullet` of a list and an item |
| `ListFormat` | Decimal, LowerAlpha, UpperAlpha, LowerRoman, UpperRoman | `format` of a list and `page-format` of a section |
| `ListType` | Bullet, Number | `type` of a list |
| `Ocg` | Print, Screen | `ocg` of an element, a layer and a ruling |
| `Orientation` | Portrait, Landscape | `orientation` of a document and a section |
| `PageScope` | Each, First, Last, Odd, Even | `page` of a layer and a region; a range stays a string |
| `PageSize` | A0, A1, A2, A3, A4, A5, A6, B4, B5, Letter, Legal, Tabloid | `size` of a document and a section; a custom size stays a string |
| `Paginate` | No, BreakBefore, BreakAfter, KeepNext | `paginate` |
| `Pdf417EcLevel` | Level0, Level1, Level2, Level3, Level4, Level5, Level6, Level7, Level8 | `ec` of a `pdf417` |
| `PdfALevel` | Level2a, Level2b, Level2u, Level3a, Level3b, Level3u | `pdfa` of the output |
| `PdfUaPart` | Part1 | `pdfua` of the output |
| `PdfXVersion` | Version4 | `pdfx` of the output |
| `Permission` | All, Print, Modify, Copy, Annotate, FillForms, Accessibility, Assemble | the words of `allow` of the output |
| `Pin` | Top, Bottom, Inset | `pin` of a region |
| `QrEcLevel` | L, M, Q, H | `ec` of a `qr` |
| `RowKeep` | WithNext | `keep` of a row |
| `RulingOrigin` | Page, Margin | `origin` of a ruling |
| `SectionType` | Toc | `type` of a section |
| `ShapeType` | Rect, Circle, Ellipse | `type` of a shape |
| `StampScale` | Fit, Fill | `scale` of a stamp |
| `TextAlign` | Left, Center, Right, Justify | `align` of a text, a `text-at` and the markdown rules |
| `TextRole` | H1, H2, H3, H4, H5, H6 | `role` of a text |

These stay strings, since a constant is for a word a person chooses by name and an attribute that takes them takes more: a custom page size, such as `100pt 200pt`, where `PageSize` names `A0` to `A6`, `B4`, `B5`, `Letter`, `Legal` and `Tabloid`; a range of pages, such as `2-4`, where `PageScope` names `each`, `first`, `last`, `odd` and `even`; and the slots `xs` to `xxl` and the keywords `fill` of a width and `full` and `fill` of a height, which an attribute that takes a length takes beside a length and an alias.

In TypeScript an attribute that takes one word of a constant has the
constant's type, so a word that is none of its values doesn't compile:
`orientation: 'landscpe'` is an error, and `'landscape'` and
`Orientation.Landscape` both pass. `size` takes a named size or a width
and a height with their units, `'210mm 297mm'`. TypeScript checks that a
custom size is two numbers, each with `pt`, `mm` or `in`, so `'210mm'`
doesn't compile. The numbers are checked when the document is rendered: a
page under 3pt wide or high, such as `'-5pt 3mm'`, is an error then.
`page`, which takes a range beside its named words, and `allow`, which
takes several words separated by spaces, are strings. A variable of type
`string` needs a cast. In the other SDKs an attribute takes a string, and
a word that is none of its values is an error when the document is
rendered, which names the words it takes, as it does for XML:
`invalid orientation value: 'landscpe' — expected portrait or landscape`.

The code tabs of these docs, and `lpdf codegen`, write a constant where the schema has one.
