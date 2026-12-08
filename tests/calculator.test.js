
import test from "node:test";
import assert from "node:assert/strict";
import { add, subtract, multiply, divide } from "../calculator.js";

test("Penjumlahan 10 + 5", () => {
    assert.equal(add(10, 5), 15);
});

test("Pengurangan 10 - 5", () => {
    assert.equal(subtract(10, 5), 5);
});

test("Perkalian 10 * 5", () => {
    assert.equal(multiply(10, 5), 50);
});

test("Pembagian 10 / 5", () => {
    assert.equal(divide(10, 5), 2);
});

test("Pembagian dengan nol", () => {
    assert.throws(() => divide(10, 0), {
        message: "Tidak dapat membagi dengan nol"
    });
});
