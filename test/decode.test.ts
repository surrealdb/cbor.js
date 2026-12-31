import { expect, test } from "bun:test";
import { decode } from "../src";

// Indefinite-length strings from RFC 8949, Appendix A.
test("decodes only the bytes in the byte string chunks", () => {
    const result = decode(Buffer.from("5f42010243030405ff", "hex"));
    expect(result).toBeInstanceOf(ArrayBuffer);
    expect(result.byteLength).toBe(5);
    expect(new Uint8Array(result)).toEqual(Uint8Array.of(1, 2, 3, 4, 5));
});

test("decodes text string chunks without extra characters", () => {
    expect(decode(Buffer.from("7f657374726561646d696e67ff", "hex"))).toBe("streaming");
});

test("decodes indefinite-length strings with no chunks", () => {
    expect(decode(Uint8Array.of(0x5f, 0xff)).byteLength).toBe(0);
    expect(decode(Uint8Array.of(0x7f, 0xff))).toBe("");
});
