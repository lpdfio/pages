/* @ts-self-types="./lpdf.d.ts" */

export class LpdfEngine {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        LpdfEngineFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_lpdfengine_free(ptr, 0);
    }
    /**
     * The read of `LCrossIndustryInvoice.generatePdf`: `extract_invoice_data`, under this engine's memory cap
     * instead of the default, as the SDK reads the invoice on the engine's worker before it formats the values.
     * @param {Uint8Array} invoice_xml
     * @param {string | null} [invoice_map]
     * @returns {string}
     */
    extract_invoice_data(invoice_xml, invoice_map) {
        let deferred4_0;
        let deferred4_1;
        try {
            const ptr0 = passArray8ToWasm0(invoice_xml, wasm.__wbindgen_malloc);
            const len0 = WASM_VECTOR_LEN;
            var ptr1 = isLikeNone(invoice_map) ? 0 : passStringToWasm0(invoice_map, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            var len1 = WASM_VECTOR_LEN;
            const ret = wasm.lpdfengine_extract_invoice_data(this.__wbg_ptr, ptr0, len0, ptr1, len1);
            var ptr3 = ret[0];
            var len3 = ret[1];
            if (ret[3]) {
                ptr3 = 0; len3 = 0;
                throw takeFromExternrefTable0(ret[2]);
            }
            deferred4_0 = ptr3;
            deferred4_1 = len3;
            return getStringFromWasm0(ptr3, len3);
        } finally {
            wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
        }
    }
    /**
     * Register the bytes of a file a document carries, for the `<file>` of its `<attachments>` whose `ref`, or with
     * no ref whose name, is `name`. The PDF carries them as they are.
     * @param {string} name
     * @param {Uint8Array} bytes
     */
    load_file(name, bytes) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        wasm.lpdfengine_load_file(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * Register raw font bytes (TTF/OTF) for a custom font name.
     * Call this once per font before calling `render_pdf`.
     * Glyph advance-width metrics are extracted automatically from the font
     * bytes so the layout engine can measure text accurately — no separate
     * `set_font_metrics` call is required.
     * @param {string} name
     * @param {Uint8Array} bytes
     */
    load_font(name, bytes) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        wasm.lpdfengine_load_font(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * Register raw image bytes (JPEG, PNG, WebP, GIF, TIFF, BMP or SVG) for an image name. An SVG is read here, so a
     * file the engine can't draw is an error of the render that uses it.
     * Call this for every image referenced by `<img name="…">` nodes.
     * @param {string} name
     * @param {Uint8Array} bytes
     */
    load_image(name, bytes) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        wasm.lpdfengine_load_image(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * Register the text of a file of Markdown rules, the root of which is a `<markdown-styles>`, for the
     * `src` that names it. The engine reads no files: call this once for every `<markdown-styles src="…">`
     * of the document before `render_pdf`, as `load_font` is called for a font.
     * @param {string} src
     * @param {string} xml
     */
    load_markdown_styles(src, xml) {
        const ptr0 = passStringToWasm0(src, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(xml, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        wasm.lpdfengine_load_markdown_styles(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * Register the bytes of an ICC colour profile, for the `<profile>` of a document's `<assets>` whose `ref`, or with
     * no ref whose name, is `name`: the press profile a PDF/X document names in `<output profile>`.
     * @param {string} name
     * @param {Uint8Array} bytes
     */
    load_profile(name, bytes) {
        const ptr0 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        wasm.lpdfengine_load_profile(this.__wbg_ptr, ptr0, len0, ptr1, len1);
    }
    /**
     * Merge existing PDFs into one PDF made for printing. Each source page is drawn on a page of its own size, its
     * annotations that print are flattened from their stored appearances, and its layers cross over as they print.
     *
     * `pdfs` holds the files' bytes one after the other, and `sources` is a JSON list that cuts them up: each entry
     * has the file's `name`, which every error about it names, and its `length`. `options` is a JSON object of
     * `allow-signed`, `allow-restricted` and `double-sided`, each off by default, or empty. Without a valid license
     * key, each merged page gets the attribution line of a render in its top-right corner.
     * @param {Uint8Array} pdfs
     * @param {string} sources
     * @param {string} options
     * @returns {Uint8Array}
     */
    merge(pdfs, sources, options) {
        const ptr0 = passArray8ToWasm0(pdfs, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(sources, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(options, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.lpdfengine_merge(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v4 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v4;
    }
    /**
     * @param {string} license_key
     */
    constructor(license_key) {
        const ptr0 = passStringToWasm0(license_key, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.lpdfengine_new(ptr0, len0);
        this.__wbg_ptr = ret >>> 0;
        LpdfEngineFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * @param {string} xml
     * @returns {string}
     */
    render(xml) {
        let deferred2_0;
        let deferred2_1;
        try {
            const ptr0 = passStringToWasm0(xml, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.lpdfengine_render(this.__wbg_ptr, ptr0, len0);
            deferred2_0 = ret[0];
            deferred2_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * `LCrossIndustryInvoice.generatePdf` with a template: renders `xml` with the values of the invoice bound under
     * the prefix of `invoice_map`, or of the default map, beside `json_data`, and makes the file a Factur-X invoice,
     * PDF/A-3 with `invoice_xml` attached under the name its profile asks for.
     *
     * `invoice_data` is the JSON of the values `extract_invoice_data` read from `invoice_xml` with the same map,
     * after the SDK applied the caller's `format` functions. The template's paths under the prefix are checked
     * against the map first, so a name the map lacks is an error, not a blank. A PDF/A-3 file is not encrypted, so
     * the call takes no passwords.
     * @param {string} xml
     * @param {string | null | undefined} json_data
     * @param {Uint8Array} invoice_xml
     * @param {string | null | undefined} invoice_map
     * @param {string} invoice_data
     * @returns {Uint8Array}
     */
    render_invoice_pdf(xml, json_data, invoice_xml, invoice_map, invoice_data) {
        const ptr0 = passStringToWasm0(xml, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(json_data) ? 0 : passStringToWasm0(json_data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ptr2 = passArray8ToWasm0(invoice_xml, wasm.__wbindgen_malloc);
        const len2 = WASM_VECTOR_LEN;
        var ptr3 = isLikeNone(invoice_map) ? 0 : passStringToWasm0(invoice_map, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len3 = WASM_VECTOR_LEN;
        const ptr4 = passStringToWasm0(invoice_data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len4 = WASM_VECTOR_LEN;
        const ret = wasm.lpdfengine_render_invoice_pdf(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v6 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v6;
    }
    /**
     * `LCrossIndustryInvoice.generatePdf` with a document built in code: renders the JSON kit tree `json` and makes
     * the file a Factur-X invoice, PDF/A-3 with `invoice_xml` attached under the name its profile asks for. The
     * document has no bindings, so it takes no map and no data.
     * @param {string} json
     * @param {Uint8Array} invoice_xml
     * @returns {Uint8Array}
     */
    render_invoice_tree_pdf(json, invoice_xml) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passArray8ToWasm0(invoice_xml, wasm.__wbindgen_malloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.lpdfengine_render_invoice_tree_pdf(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v3 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v3;
    }
    /**
     * Render `xml` to binary PDF bytes.
     *
     * Any custom fonts referenced in `<font src="…">` declarations must have
     * their bytes registered via `load_font` before calling this method.
     *
     * `json_data` is an optional JSON string used to resolve `data-*`
     * attributes in the template.  Pass `None` (or `null` / `undefined` from
     * JavaScript) to render the template with its inline fallback content.
     *
     * The rest is for a document that asks for encryption in its `<output>`, which sets the cipher and
     * the permissions: the passwords, which the template never holds, and `entropy`, at least 32 random
     * bytes from the host's secure generator for AES-256. A document that asks for encryption needs an
     * owner password, or `skip_encryption` to render it unencrypted, as a preview does; passwords for a
     * document that doesn't ask for it are an error, and so are passwords with `skip_encryption`.
     * @param {string} xml
     * @param {string | null | undefined} json_data
     * @param {string | null | undefined} user_password
     * @param {string | null | undefined} owner_password
     * @param {boolean} skip_encryption
     * @param {Uint8Array} entropy
     * @returns {Uint8Array}
     */
    render_pdf(xml, json_data, user_password, owner_password, skip_encryption, entropy) {
        const ptr0 = passStringToWasm0(xml, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(json_data) ? 0 : passStringToWasm0(json_data, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        var ptr2 = isLikeNone(user_password) ? 0 : passStringToWasm0(user_password, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len2 = WASM_VECTOR_LEN;
        var ptr3 = isLikeNone(owner_password) ? 0 : passStringToWasm0(owner_password, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len3 = WASM_VECTOR_LEN;
        const ptr4 = passArray8ToWasm0(entropy, wasm.__wbindgen_malloc);
        const len4 = WASM_VECTOR_LEN;
        const ret = wasm.lpdfengine_render_pdf(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, skip_encryption, ptr4, len4);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v6 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v6;
    }
    /**
     * @param {string} json
     * @returns {string}
     */
    render_tree(json) {
        let deferred2_0;
        let deferred2_1;
        try {
            const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
            const len0 = WASM_VECTOR_LEN;
            const ret = wasm.lpdfengine_render_tree(this.__wbg_ptr, ptr0, len0);
            deferred2_0 = ret[0];
            deferred2_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
        }
    }
    /**
     * Render a JSON kit-tree document to PDF bytes.
     *
     * This is the JSON counterpart of `render_pdf`. The Node adapter uses it
     * when an `LpdfDocument` Kit tree is passed to `renderPdf()`, avoiding an
     * intermediate XML serialisation step. PHP, Python, and .NET adapters also
     * use this entry point.
     *
     * The passwords, `skip_encryption` and `entropy` are those of `render_pdf`, for a document whose
     * `output` asks for encryption.
     * @param {string} json
     * @param {string | null | undefined} user_password
     * @param {string | null | undefined} owner_password
     * @param {boolean} skip_encryption
     * @param {Uint8Array} entropy
     * @returns {Uint8Array}
     */
    render_tree_pdf(json, user_password, owner_password, skip_encryption, entropy) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(user_password) ? 0 : passStringToWasm0(user_password, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        var ptr2 = isLikeNone(owner_password) ? 0 : passStringToWasm0(owner_password, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len2 = WASM_VECTOR_LEN;
        const ptr3 = passArray8ToWasm0(entropy, wasm.__wbindgen_malloc);
        const len3 = WASM_VECTOR_LEN;
        const ret = wasm.lpdfengine_render_tree_pdf(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, skip_encryption, ptr3, len3);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v5 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v5;
    }
    /**
     * Set an optional ISO 8601 creation timestamp (e.g. `"2024-06-01T12:00:00"`, `"2024-06-01T12:00:00.000Z"` or
     * `"2024-06-01T12:00:00+01:00"`). When provided, written as `/CreationDate` in the PDF info dictionary, with
     * the precision and the time zone it was given in; a value that is not a date makes the render an error.
     * Omitting this keeps builds reproducible (no embedded timestamp).
     * @param {string} iso
     */
    set_created_on(iso) {
        const ptr0 = passStringToWasm0(iso, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.lpdfengine_set_created_on(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Inject glyph advance-width tables for custom fonts.
     *
     * Call this *before* `render_pdf` / `render` when the document uses custom
     * fonts (declared via `<font src="…"`). The adapter extracts these widths
     * from the font binary and passes them as a JSON object:
     *
     * ```json
     * { "fontName": { "default": 500, "ascii": [260, 285, …] } }
     * ```
     *
     * `ascii` is a 95-element array for code points 32–126. `default` is used
     * for code points outside that range. All values are in 1/1000 em units.
     * @param {string} json
     */
    set_font_metrics(json) {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        wasm.lpdfengine_set_font_metrics(this.__wbg_ptr, ptr0, len0);
    }
    /**
     * Set the memory a render may allocate, in megabytes: 1024 when it isn't set. A render that needs more stops
     * with an error that names the cap. What the engine holds before the render, such as its loaded fonts, doesn't
     * count.
     *
     * Returns an error when `mb` is 0 or above 4096, the most 32-bit WebAssembly addresses.
     * @param {number} mb
     */
    set_max_memory_mb(mb) {
        const ret = wasm.lpdfengine_set_max_memory_mb(this.__wbg_ptr, mb);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Set the current Unix timestamp (seconds) for license expiry checking.
     * Must be called before `render_pdf` when using a Community key, which the clock
     * ends. If not set (default `0`), expiry is not checked. A paid key's term is
     * compared with the day this build was released, which needs no clock.
     * @param {bigint} unix
     */
    set_now(unix) {
        wasm.lpdfengine_set_now(this.__wbg_ptr, unix);
    }
    /**
     * Split an existing PDF into pieces, each a PDF made for printing as `merge` makes it, and return them as an array
     * of `Uint8Array`s, one a piece, in the order given. The file is read and checked once.
     *
     * `pdf` is the file's bytes and `name` its name, which every error names. `pieces` is a JSON list of page scopes,
     * one a piece (`"3"`, `"2-4"`, `"last"`, `"odd"`), each piece holding the pages its scope names in the file's
     * order. `options` is a JSON object of `allow-signed` and `allow-restricted`, each off by default, or empty.
     * Without a valid license key, each page of each piece gets the attribution line of a render in its top-right
     * corner.
     * @param {Uint8Array} pdf
     * @param {string} name
     * @param {string} pieces
     * @param {string} options
     * @returns {any[]}
     */
    split(pdf, name, pieces, options) {
        const ptr0 = passArray8ToWasm0(pdf, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(pieces, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ptr3 = passStringToWasm0(options, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len3 = WASM_VECTOR_LEN;
        const ret = wasm.lpdfengine_split(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v5 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v5;
    }
    /**
     * Split an existing PDF into pieces of `pages` pages each, the last one shorter when they don't divide, as `split`
     * does: `split_every(pdf, name, 1, options)` is a file for each page. `pages` is a JS number, which the split
     * refuses, naming the file, when it is not whole and 1 or more: an integer type would read -1 as 4294967295.
     * @param {Uint8Array} pdf
     * @param {string} name
     * @param {number} pages
     * @param {string} options
     * @returns {any[]}
     */
    split_every(pdf, name, pages, options) {
        const ptr0 = passArray8ToWasm0(pdf, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(name, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(options, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.lpdfengine_split_every(this.__wbg_ptr, ptr0, len0, ptr1, len1, pages, ptr2, len2);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v4 = getArrayJsValueFromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v4;
    }
    /**
     * Draw PNG stamps over the pages of an existing PDF, and return the file with them added as an incremental
     * update: the input, byte for byte, then the images and the pages they change. The original bytes stay as they
     * were, so an owner password and its permissions stay. The bytes a digital signature signed stay too, but
     * Acrobat shows the signature as invalid, since the stamp changes a page after signing, so a signed file is an
     * error unless `allow-signed` is set.
     *
     * `stamps` is a JSON list of stamps, each with an `image`, the name of a PNG loaded with `load_image`, a `page`
     * scope, a box (`x`, `y`, `anchor`, `width`, `height`, placed as a layer element is) and how the image sits in it
     * (`align`, `justify`, `scale`, `max-grow`). `options` is a JSON object of `allow-signed`, off by default, or
     * empty. Without a valid license key, each stamped page gets the attribution line of a render in its top-right
     * corner.
     * @param {Uint8Array} pdf
     * @param {string} stamps
     * @param {string} options
     * @returns {Uint8Array}
     */
    stamp(pdf, stamps, options) {
        const ptr0 = passArray8ToWasm0(pdf, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(stamps, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(options, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.lpdfengine_stamp(this.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2);
        if (ret[3]) {
            throw takeFromExternrefTable0(ret[2]);
        }
        var v4 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v4;
    }
}
if (Symbol.dispose) LpdfEngine.prototype[Symbol.dispose] = LpdfEngine.prototype.free;

/**
 * What this build of the engine makes of a license key, as JSON.
 *
 * ```json
 * { "status": "licensed", "product": "lpdf", "tier": "professional",
 *   "covers": "2027-09-19T00:00:00Z", "license": "L-7K3M9Q", "key": 3 }
 * ```
 *
 * `status` is one of `licensed`, `no_key`, `expired`, `released_after_term`, `version_mismatch`,
 * `wrong_product`, `unknown_key`, `bad_signature` or `malformed`. The remaining fields appear only
 * once the signature verified — see [`license::report_json`].
 *
 * A free function, not a method: asking what a key is should not require building an engine.
 * `now_unix` is the caller's clock in seconds, since wasm has none; `0` skips the expiry check of
 * a Community key. A paid key's term is compared with the day this build was released.
 *
 * The answer is this build's. An engine older than the key, or one built for another
 * environment, answers `unknown_key` — which is the useful part, not a caveat.
 * @param {string} token
 * @param {bigint} now_unix
 * @returns {string}
 */
export function check_license(token, now_unix) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(token, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.check_license(ptr0, len0, now_unix);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * Generate SDK source code from one or more bare Lpdf XML elements (a fragment).
 *
 * Unlike `codegen_wasm`, this accepts a snippet without the `<lpdf>` wrapper and
 * returns just the node expression(s) — no imports, no engine setup, no boilerplate.
 * Ideal for documentation code examples where the same XML snippet should be shown
 * in multiple target languages.
 *
 * `options_json` accepts the same shape as `codegen_wasm`:
 * - `target`: `"js"`, `"dotnet"`, `"php"`, `"python"` or `"java"` (required)
 * - `indent`: `2` or `4` (optional, default `4`)
 * @param {string} xml
 * @param {string} options_json
 * @returns {string}
 */
export function codegen_fragment_wasm(xml, options_json) {
    let deferred4_0;
    let deferred4_1;
    try {
        const ptr0 = passStringToWasm0(xml, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(options_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.codegen_fragment_wasm(ptr0, len0, ptr1, len1);
        var ptr3 = ret[0];
        var len3 = ret[1];
        if (ret[3]) {
            ptr3 = 0; len3 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred4_0 = ptr3;
        deferred4_1 = len3;
        return getStringFromWasm0(ptr3, len3);
    } finally {
        wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
    }
}

/**
 * Generate SDK source code from an Lpdf XML string.
 *
 * `options_json` is a JSON object with:
 * - `target`: `"js"`, `"dotnet"`, `"php"`, `"python"` or `"java"` (required)
 * - `indent`: `2` or `4` (optional, default `4`)
 *
 * Returns the generated source code as a string.
 * @param {string} xml
 * @param {string} options_json
 * @returns {string}
 */
export function codegen_wasm(xml, options_json) {
    let deferred4_0;
    let deferred4_1;
    try {
        const ptr0 = passStringToWasm0(xml, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(options_json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.codegen_wasm(ptr0, len0, ptr1, len1);
        var ptr3 = ret[0];
        var len3 = ret[1];
        if (ret[3]) {
            ptr3 = 0; len3 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred4_0 = ptr3;
        deferred4_1 = len3;
        return getStringFromWasm0(ptr3, len3);
    } finally {
        wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
    }
}

/**
 * `LCrossIndustryInvoice.defaultInvoiceMap`: Lpdf's default invoice map, as XML text, the start of a team's own map.
 * @returns {string}
 */
export function default_invoice_map() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.default_invoice_map();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * `LCrossIndustryInvoice.extractInvoiceData`: the values of `invoice_xml`, an EN 16931 Cross Industry Invoice, read
 * through `invoice_map`, or Lpdf's default map without one, as the JSON
 * `{ "data": …, "typed": [{ "at": ["lines", 0, "unit"], "type": "code", "name": "lines.unit" }, …] }`. The SDK
 * applies the caller's `format` function of each type to the values `typed` lists.
 *
 * It uses no engine instance: it reads no fonts and no key, under the default memory cap. Returns an error for a map
 * that is not one or doesn't fit the schema, an invoice that is not a Cross Industry Invoice or is MINIMUM or BASIC
 * WL, and a required value the invoice lacks.
 * @param {Uint8Array} invoice_xml
 * @param {string | null} [invoice_map]
 * @returns {string}
 */
export function extract_invoice_data(invoice_xml, invoice_map) {
    let deferred4_0;
    let deferred4_1;
    try {
        const ptr0 = passArray8ToWasm0(invoice_xml, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(invoice_map) ? 0 : passStringToWasm0(invoice_map, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.extract_invoice_data(ptr0, len0, ptr1, len1);
        var ptr3 = ret[0];
        var len3 = ret[1];
        if (ret[3]) {
            ptr3 = 0; len3 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred4_0 = ptr3;
        deferred4_1 = len3;
        return getStringFromWasm0(ptr3, len3);
    } finally {
        wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
    }
}

/**
 * Convert a JSON kit-tree (produced by `LpdfKit` in any adapter) to an lpdf
 * XML string.
 *
 * Useful for debugging Kit-generated documents, saving them as `.xml` files,
 * or feeding them into the XML render path. The output is equivalent to
 * hand-authored XML and passes through `render_pdf` without modification.
 * @param {string} json
 * @returns {string}
 */
export function kit_to_xml(json) {
    let deferred3_0;
    let deferred3_1;
    try {
        const ptr0 = passStringToWasm0(json, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.kit_to_xml(ptr0, len0);
        var ptr2 = ret[0];
        var len2 = ret[1];
        if (ret[3]) {
            ptr2 = 0; len2 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred3_0 = ptr2;
        deferred3_1 = len2;
        return getStringFromWasm0(ptr2, len2);
    } finally {
        wasm.__wbindgen_free(deferred3_0, deferred3_1, 1);
    }
}

/**
 * The template `template` with an `<image>` declared for each path of the JSON array `srcs`, named as
 * `markdown_file_images` says.
 * @param {string} template
 * @param {string} srcs
 * @returns {string}
 */
export function markdown_declare_images(template, srcs) {
    let deferred4_0;
    let deferred4_1;
    try {
        const ptr0 = passStringToWasm0(template, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(srcs, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.markdown_declare_images(ptr0, len0, ptr1, len1);
        var ptr3 = ret[0];
        var len3 = ret[1];
        if (ret[3]) {
            ptr3 = 0; len3 = 0;
            throw takeFromExternrefTable0(ret[2]);
        }
        deferred4_0 = ptr3;
        deferred4_1 = len3;
        return getStringFromWasm0(ptr3, len3);
    } finally {
        wasm.__wbindgen_free(deferred4_0, deferred4_1, 1);
    }
}

/**
 * The rules a `<markdown>` with no styles uses, as the file to start a style of one's own from.
 * @returns {string}
 */
export function markdown_default_styles() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.markdown_default_styles();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * The data a template gets for the `.md` file `markdown`, as JSON: the text as `markdown`, and the fields of its
 * front matter, each a string.
 * @param {string} markdown
 * @returns {string}
 */
export function markdown_file_data(markdown) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(markdown, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.markdown_file_data(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * The relative paths of the images of the `.md` file `markdown`, as a JSON array. The caller declares them with
 * `markdown_declare_images` and loads each file, relative to the `.md`, under the name `markdown-image-N` where N
 * counts from 1 in the order of the array.
 * @param {string} markdown
 * @returns {string}
 */
export function markdown_file_images(markdown) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passStringToWasm0(markdown, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.markdown_file_images(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}

/**
 * The looks a `.md` file can start from besides the default one, as a JSON array of `name`, `label`, `description`
 * and `styles`: the file of styles, to write beside the `.md` file and edit.
 * @returns {string}
 */
export function markdown_style_presets() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.markdown_style_presets();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}

/**
 * The template that wraps a `.md` file when it is rendered with no template of its own: A4, a margin and the
 * page number. It reads the Markdown from the data `markdown`, the rest of which is the file's front matter.
 * @returns {string}
 */
export function markdown_template() {
    let deferred1_0;
    let deferred1_1;
    try {
        const ret = wasm.markdown_template();
        deferred1_0 = ret[0];
        deferred1_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
    }
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_throw_6b64449b9b9ed33c: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_getRandomValues_cc7f052a444bb2ce: function() { return handleError(function (arg0, arg1) {
            globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
        }, arguments); },
        __wbindgen_cast_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_cast_0000000000000002: function(arg0, arg1) {
            var v0 = getArrayU8FromWasm0(arg0, arg1).slice();
            wasm.__wbindgen_free(arg0, arg1 * 1, 1);
            // Cast intrinsic for `Vector(U8) -> Externref`.
            const ret = v0;
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            const offset = table.grow(4);
            table.set(0, undefined);
            table.set(offset + 0, undefined);
            table.set(offset + 1, null);
            table.set(offset + 2, true);
            table.set(offset + 3, false);
        },
    };
    return {
        __proto__: null,
        "./lpdf_bg.js": import0,
    };
}

const LpdfEngineFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_lpdfengine_free(ptr >>> 0, 1));

function addToExternrefTable0(obj) {
    const idx = wasm.__externref_table_alloc();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

function getArrayJsValueFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    const mem = getDataViewMemory0();
    const result = [];
    for (let i = ptr; i < ptr + 4 * len; i += 4) {
        result.push(wasm.__wbindgen_externrefs.get(mem.getUint32(i, true)));
    }
    wasm.__externref_drop_slice(ptr, len);
    return result;
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(ptr, len);
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        const idx = addToExternrefTable0(e);
        wasm.__wbindgen_exn_store(idx);
    }
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__externref_table_dealloc(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
    numBytesDecoded += len;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
        cachedTextDecoder.decode();
        numBytesDecoded = len;
    }
    return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasm;
function __wbg_finalize_init(instance, module) {
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = module.ok && expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;


    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('lpdf_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
