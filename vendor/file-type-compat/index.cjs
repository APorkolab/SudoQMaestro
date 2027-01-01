'use strict';

// Keep the legacy API and expose the named export used by Jimp 2. Delegate parsing to patched upstream.
exports.fromBuffer = async buffer => (await import('file-type-modern')).fileTypeFromBuffer(buffer);
exports.fromFile = async path => (await import('file-type-modern')).fileTypeFromFile(path);
exports.fromStream = async stream => (await import('file-type-modern')).fileTypeFromStream(stream);
exports.fromTokenizer = async tokenizer => (await import('file-type-modern')).fileTypeFromTokenizer(tokenizer);

exports.fileTypeFromBuffer = exports.fromBuffer;
