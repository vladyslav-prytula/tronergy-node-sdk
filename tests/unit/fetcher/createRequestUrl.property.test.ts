import * as fc from "fast-check";
import { createRequestUrl } from "../../../src/core/fetcher/createRequestUrl";

const BASE = "https://api.example.com/orders";
const text = fc.string({ unit: "grapheme" });
// qs reads square brackets in a name as nesting, so names here are plain.
const name = fc.string({ unit: fc.constantFrom(..."abcXYZ019_-& =?#%+") , minLength: 1 });

describe("createRequestUrl with random input", () => {
    it("keeps every name and value, whatever signs they hold", () => {
        fc.assert(
            fc.property(fc.dictionary(name, text), (query) => {
                const url = new URL(createRequestUrl(BASE, query));
                expect(url.origin + url.pathname).toBe(BASE);
                expect(url.hash).toBe("");
                expect(Object.fromEntries(url.searchParams)).toEqual({ ...query });
            }),
        );
    });

    it("repeats the name for each value of a list", () => {
        fc.assert(
            fc.property(name, fc.array(text, { minLength: 1 }), (key, values) => {
                const url = new URL(createRequestUrl(BASE, { [key]: values }));
                expect(url.searchParams.getAll(key)).toEqual(values);
            }),
        );
    });

    it("adds nothing when there is nothing to add", () => {
        expect(createRequestUrl(BASE)).toBe(BASE);
        expect(createRequestUrl(BASE, {})).toBe(BASE);
    });
});
