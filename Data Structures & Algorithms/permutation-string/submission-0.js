class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        if (s1.length > s2.length) return false;

        const windowChars = new Map();
        for (const char of s1) {
            windowChars.set(char, (windowChars.get(char) || 0) + 1);
        }

        const window = s1.length;
        for (let i = 0; i < s2.length; i++) {
            const currentChar = s2[i];
            if (windowChars.has(currentChar)) {
                windowChars.set(currentChar, windowChars.get(currentChar) - 1);
            }
            if (i >= window) {
                const startWin = s2[i - window];
                if (windowChars.has(startWin)) {
                    windowChars.set(startWin, windowChars.get(startWin) + 1);
                }
            }
            if (i >= window - 1) {
                if ([...windowChars.values()].every(value => value === 0)) return true;
            }
        }
        return false;
    }
}