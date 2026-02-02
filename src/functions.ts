import exp from "constants";

/**
 * Consumes a single temperature in Fahrenheit (a number) and converts to Celsius
 * using this formula:
 *      C = (F - 32) * 5/9
 */
export function fahrenheitToCelius(temperature: number): number {
    return ((temperature - 32) * 5) / 9;
}
test("fahrenheitToCelius function works", () => {
    expect(fahrenheitToCelius(32)).toBe(0);
    expect(fahrenheitToCelius(-40)).toBe(-40);

    expect(fahrenheitToCelius(-22)).toBe(-30);
    expect(fahrenheitToCelius(14)).toBe(-10);
    expect(fahrenheitToCelius(68)).toBe(20);
});
/**
 * Consumes three numbers and produces their sum. BUT you should only add a number
 * if the number is greater than zero.
 */
export function add3(first: number, second: number, third: number): number {
    let sum = 0;
    if (first > 0) sum += first;
    if (second > 0) sum += second;
    if (third > 0) sum += third;
    return sum;
}
test("add3 function works", () => {
    expect(add3(1, 2, 3)).toBe(6);
    expect(add3(9, 7, 4)).toBe(20);
    expect(add3(6, -3, 9)).toBe(15);
    expect(add3(10, 1, -0)).toBe(11);
});

/**
 * Consumes a string and produces the same string in UPPERCASE and with an exclamation
 * mark added to the end.
 */
export function shout(message: string): string {
    return message.toUpperCase() + "!";
}
test("shout function works", () => {
    expect(shout("Hello")).toBe("HELLO!");
    expect(shout("What?")).toBe("WHAT?!");
    expect(shout("oHo")).toBe("OHO!");
    expect(shout("AHHHH!!!")).toBe("AHHHH!!!!");
});

/**
 * Consumes a string (a message) and returns a boolean if the string ends in a question
 * mark. Do not use an `if` statement in solving this question.
 */
export function isQuestion(message: string): boolean {
    return message.endsWith("?");
}
test("isQuestion function works", () => {
    expect(isQuestion("Who are you?")).toBe(true);
    expect(isQuestion("WHAT ARE YOU!?")).toBe(true);
    expect(isQuestion("WHAT IS THIS?!")).toBe(false);

    expect(isQuestion("OH GOD!")).toBe(false);
    expect(isQuestion("Oh nevermind, it's fine.")).toBe(false);
    expect(isQuestion("")).toBe(false);
});

/**
 * Consumes a word (a string) and returns either `true`, `false`, or `null`. If the string
 * is "yes" (upper or lower case), then return `true`. If the string is "no" (again, either
 * upper or lower case), then return `false`. Otherwise, return `null`.
 */
export function convertYesNo(word: string): boolean | null {
    if (word.toLowerCase() === "yes") {
        return true;
    } else if (word.toLowerCase() === "no") {
        return false;
    } else {
        return null;
    }
}
test("convertYesNo function works", () => {
    expect(convertYesNo("yes")).toBe(true);
    expect(convertYesNo("YES")).toBe(true);
    expect(convertYesNo("NO")).toBe(false);
    expect(convertYesNo("no")).toBe(false);
    expect(convertYesNo("Apple")).toBe(null);
    expect(convertYesNo("Bananas")).toBe(null);
});
