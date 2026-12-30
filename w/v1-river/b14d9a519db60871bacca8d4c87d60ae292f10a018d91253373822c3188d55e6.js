/* @ts-self-types="./likely_wasm.d.ts" */

/**
 * The frequency table after any run of tokens (the river's).
 */
export class Atlas {
    static __wrap(ptr) {
        const obj = Object.create(Atlas.prototype);
        obj.__wbg_ptr = ptr;
        AtlasFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        AtlasFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_atlas_free(ptr, 0);
    }
    /**
     * A token's bytes; none for end-of-text.
     * @param {number} id
     * @returns {Uint8Array}
     */
    bytes(id) {
        const ret = wasm.atlas_bytes(this.__wbg_ptr, id);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
    /**
     * The standard tokenization of `text`, as find's; bytes no token has are left out.
     * @param {string} text
     * @returns {Uint32Array}
     */
    path(text) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.atlas_path(this.__wbg_ptr, ptr0, len0);
        var v2 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        return v2;
    }
    /**
     * The table for the token after `path`, in token-id order; `undefined` at the cap or for a
     * token the model doesn't have.
     * @param {Uint32Array | number[]} path
     * @returns {Uint32Array | undefined}
     */
    table(path) {
        const ptr0 = passArray32ToWasm0(path, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.atlas_table(this.__wbg_ptr, ptr0, len0);
        let v2;
        if (ret[0] !== 0) {
            v2 = getArrayU32FromWasm0(ret[0], ret[1]).slice();
            wasm.__wbindgen_free(ret[0], ret[1] * 4, 4);
        }
        return v2;
    }
    /**
     * The number of tokens in the vocabulary.
     * @returns {number}
     */
    tokens() {
        const ret = wasm.atlas_tokens(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) Atlas.prototype[Symbol.dispose] = Atlas.prototype.free;

/**
 * The edition's token cap: a document ends at end-of-text or after this many tokens.
 * @returns {number}
 */
export function CAP() {
    const ret = wasm.CAP();
    return ret >>> 0;
}

/**
 * Address → document, one token per `next`.
 */
export class Decoder {
    static __wrap(ptr) {
        const obj = Object.create(Decoder.prototype);
        obj.__wbg_ptr = ptr;
        DecoderFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        DecoderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_decoder_free(ptr, 0);
    }
    /**
     * The most tokens a document holds here.
     * @returns {number}
     */
    cap() {
        const ret = wasm.decoder_cap(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * How the document ended; `undefined` while it goes on.
     * @returns {End | undefined}
     */
    end() {
        const ret = wasm.decoder_end(this.__wbg_ptr);
        return __wbindgen_enum_End[ret];
    }
    /**
     * The coder fingerprint over every frequency table used so far (the self-test's).
     * @returns {number}
     */
    fingerprint() {
        const ret = wasm.decoder_fingerprint(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * The document's next token; `undefined` if none was started or it has ended. End-of-text is
     * returned as a token, and ends the document; so does the cap's last token.
     * @returns {Token | undefined}
     */
    next() {
        const ret = wasm.decoder_next(this.__wbg_ptr);
        return ret === 0 ? undefined : Token.__wrap(ret);
    }
    /**
     * Once the document has ended: its shortest address.
     * @returns {string | undefined}
     */
    shortest() {
        const ret = wasm.decoder_shortest(this.__wbg_ptr);
        let v1;
        if (ret[0] !== 0) {
            v1 = getStringFromWasm0(ret[0], ret[1]);
            wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        }
        return v1;
    }
    /**
     * Starts the document at `address`, dropping any other. Throws `Address` for a character
     * that is neither an address character nor a separator.
     * @param {string} address
     */
    start(address) {
        const ptr0 = passStringToWasm0(address, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.decoder_start(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
    /**
     * Tokens decoded so far, end-of-text not counted.
     * @returns {number}
     */
    tokens() {
        const ret = wasm.decoder_tokens(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Once the document has ended: the fewest leading bits of its address whose every
     * continuation decodes to it (the rest can change or go); more than the address has if its
     * implicit zeros count.
     * @returns {number | undefined}
     */
    used() {
        const ret = wasm.decoder_used(this.__wbg_ptr);
        return ret === Number.MAX_SAFE_INTEGER ? undefined : ret;
    }
}
if (Symbol.dispose) Decoder.prototype[Symbol.dispose] = Decoder.prototype.free;

/**
 * Text → address, a few tokens per `step`.
 */
export class Encoder {
    static __wrap(ptr) {
        const obj = Object.create(Encoder.prototype);
        obj.__wbg_ptr = ptr;
        EncoderFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        EncoderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_encoder_free(ptr, 0);
    }
    /**
     * The most tokens a text may have here.
     * @returns {number}
     */
    cap() {
        const ret = wasm.encoder_cap(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Steps done in the find under way; 0 when idle.
     * @returns {number}
     */
    done() {
        const ret = wasm.encoder_done(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * Starts finding `text`, dropping any find under way. Returns the steps it will take; throws
     * `TooLong` if it has more tokens than the cap.
     * @param {string} text
     * @returns {number}
     */
    start(text) {
        const ptr0 = passStringToWasm0(text, wasm.__wbindgen_malloc, wasm.__wbindgen_realloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.encoder_start(this.__wbg_ptr, ptr0, len0);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return ret[0] >>> 0;
    }
    /**
     * Codes up to `max` more tokens (at least one). Returns what was found once the last one is
     * coded; `undefined` while there's more to do, or if no find is under way.
     * @param {number} max
     * @returns {Found | undefined}
     */
    step(max) {
        const ret = wasm.encoder_step(this.__wbg_ptr, max);
        return ret === 0 ? undefined : Found.__wrap(ret);
    }
    /**
     * Steps in all in the find under way; 0 when idle.
     * @returns {number}
     */
    steps() {
        const ret = wasm.encoder_steps(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) Encoder.prototype[Symbol.dispose] = Encoder.prototype.free;

/**
 * What a find found.
 */
export class Found {
    static __wrap(ptr) {
        const obj = Object.create(Found.prototype);
        obj.__wbg_ptr = ptr;
        FoundFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        FoundFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_found_free(ptr, 0);
    }
    /**
     * The shortest address of the text's standard tokenization.
     * @returns {string}
     */
    get address() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.__wbg_get_found_address(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
    /**
     * Whether bytes no token has were left out: the address is then the text's without them.
     * @returns {boolean}
     */
    get dropped() {
        const ret = wasm.__wbg_get_found_dropped(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Its tokens, end-of-text not counted.
     * @returns {number}
     */
    get tokens() {
        const ret = wasm.__wbg_get_found_tokens(this.__wbg_ptr);
        return ret >>> 0;
    }
}
if (Symbol.dispose) Found.prototype[Symbol.dispose] = Found.prototype.free;

/**
 * A GGUF streamed in, chunk by chunk, into one buffer of its length, hashed on the way
 * (docs/decisions/0050-load-write-chunks.md).
 */
export class Loader {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        LoaderFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_loader_free(ptr, 0);
    }
    /**
     * Opens the loaded file as a model. Throws `File` if bytes are missing or it isn't a GGUF this
     * engine reads, `Unsupported` for a model it can't run.
     * @returns {Model}
     */
    finish() {
        const ptr = this.__destroy_into_raw();
        const ret = wasm.loader_finish(ptr);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Model.__wrap(ret[0]);
    }
    /**
     * A load of a file of `len` bytes: allocates its buffer, or throws `Memory`.
     * @param {number} len
     */
    constructor(len) {
        const ret = wasm.loader_new(len);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        this.__wbg_ptr = ret[0];
        LoaderFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Bytes still to come.
     * @returns {number}
     */
    remaining() {
        const ret = wasm.loader_remaining(this.__wbg_ptr);
        return ret >>> 0;
    }
    /**
     * The file's next bytes. Throws `File` if they go past its length; then nothing is written.
     * @param {Uint8Array | number[]} chunk
     */
    write(chunk) {
        const ptr0 = passArray8ToWasm0(chunk, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.loader_write(this.__wbg_ptr, ptr0, len0);
        if (ret[1]) {
            throw takeFromExternrefTable0(ret[0]);
        }
    }
}
if (Symbol.dispose) Loader.prototype[Symbol.dispose] = Loader.prototype.free;

/**
 * A loaded model: makes decoders and encoders, which keep its weights alive.
 */
export class Model {
    static __wrap(ptr) {
        const obj = Object.create(Model.prototype);
        obj.__wbg_ptr = ptr;
        ModelFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        ModelFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_model_free(ptr, 0);
    }
    /**
     * An atlas for paths of fewer than `cap` tokens, as `decoder`.
     * @param {number} cap
     * @returns {Atlas}
     */
    atlas(cap) {
        const ret = wasm.model_atlas(this.__wbg_ptr, cap);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Atlas.__wrap(ret[0]);
    }
    /**
     * A decoder for documents of at most `cap` tokens, with its own KV cache (allocated here,
     * once). Throws `Cap` unless 1 ≤ `cap` ≤ the model's context, `Memory` if the cache can't be
     * allocated.
     * @param {number} cap
     * @returns {Decoder}
     */
    decoder(cap) {
        const ret = wasm.model_decoder(this.__wbg_ptr, cap);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Decoder.__wrap(ret[0]);
    }
    /**
     * An encoder for texts of at most `cap` tokens, as `decoder`.
     * @param {number} cap
     * @returns {Encoder}
     */
    encoder(cap) {
        const ret = wasm.model_encoder(this.__wbg_ptr, cap);
        if (ret[2]) {
            throw takeFromExternrefTable0(ret[1]);
        }
        return Encoder.__wrap(ret[0]);
    }
    /**
     * The file's SHA-256 as 64 lowercase hex digits, to check against the edition's.
     * @returns {string}
     */
    sha256() {
        let deferred1_0;
        let deferred1_1;
        try {
            const ret = wasm.model_sha256(this.__wbg_ptr);
            deferred1_0 = ret[0];
            deferred1_1 = ret[1];
            return getStringFromWasm0(ret[0], ret[1]);
        } finally {
            wasm.__wbindgen_free(deferred1_0, deferred1_1, 1);
        }
    }
}
if (Symbol.dispose) Model.prototype[Symbol.dispose] = Model.prototype.free;

/**
 * One decoded token.
 */
export class Token {
    static __wrap(ptr) {
        const obj = Object.create(Token.prototype);
        obj.__wbg_ptr = ptr;
        TokenFinalization.register(obj, obj.__wbg_ptr, obj);
        return obj;
    }
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        TokenFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_token_free(ptr, 0);
    }
    /**
     * Its cost in bits, `log2(total / freq)`: for display only, never part of an address.
     * @returns {number}
     */
    get bits() {
        const ret = wasm.__wbg_get_token_bits(this.__wbg_ptr);
        return ret;
    }
    /**
     * Its bytes: part of a UTF-8 character, possibly; none for end-of-text.
     * @returns {Uint8Array}
     */
    get bytes() {
        const ret = wasm.__wbg_get_token_bytes(this.__wbg_ptr);
        var v1 = getArrayU8FromWasm0(ret[0], ret[1]).slice();
        wasm.__wbindgen_free(ret[0], ret[1] * 1, 1);
        return v1;
    }
}
if (Symbol.dispose) Token.prototype[Symbol.dispose] = Token.prototype.free;

/**
 * The address of these bits, as base32 (a random document's, from random bytes).
 * @param {Uint8Array | number[]} bytes
 * @returns {string}
 */
export function addressFromBytes(bytes) {
    let deferred2_0;
    let deferred2_1;
    try {
        const ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_malloc);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.addressFromBytes(ptr0, len0);
        deferred2_0 = ret[0];
        deferred2_1 = ret[1];
        return getStringFromWasm0(ret[0], ret[1]);
    } finally {
        wasm.__wbindgen_free(deferred2_0, deferred2_1, 1);
    }
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_new_9b5ea9cac1aba38d: function(arg0, arg1) {
            const ret = new Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_set_name_b09bc1ab6d4d9f08: function(arg0, arg1, arg2) {
            arg0.name = getStringFromWasm0(arg1, arg2);
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./likely_wasm_bg.js": import0,
    };
}

const __wbindgen_enum_End = ["eot", "cap"];
const AtlasFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_atlas_free(ptr, 1));
const DecoderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_decoder_free(ptr, 1));
const EncoderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_encoder_free(ptr, 1));
const FoundFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_found_free(ptr, 1));
const LoaderFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_loader_free(ptr, 1));
const ModelFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_model_free(ptr, 1));
const TokenFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_token_free(ptr, 1));

function getArrayU32FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint32ArrayMemory0().subarray(ptr / 4, ptr / 4 + len);
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint32ArrayMemory0 = null;
function getUint32ArrayMemory0() {
    if (cachedUint32ArrayMemory0 === null || cachedUint32ArrayMemory0.byteLength === 0) {
        cachedUint32ArrayMemory0 = new Uint32Array(wasm.memory.buffer);
    }
    return cachedUint32ArrayMemory0;
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function passArray32ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 4, 4) >>> 0;
    getUint32ArrayMemory0().set(arg, ptr / 4);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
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

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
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

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedUint32ArrayMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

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

let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('likely_wasm_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
