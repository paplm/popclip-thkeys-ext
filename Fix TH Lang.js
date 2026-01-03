// #popclip
// name: Fix TH Lang
// icon: iconify:material-symbols:spellcheck-rounded
// language: javascript
// after: paste-result

const MAP = {
    // Row 1 & Shift Row 1
    '1':'ๅ', '2':'-', '3':'/', '4':'ภ', '5':'ถ', '6':'ุ', '7':'ึ', '8':'ค', '9':'ต', '0':'จ', '-':'ข', '=':'ช',
    '!':'+', '@':'๑', '#':'๒', '$':'๓', '%':'๔', '^':'ู', '&':'฿', '*':'๕', '(':'๖', ')':'๗', '_':'๘', '+':'๙',
    // Row 2 & Shift Row 2
    'q':'ๆ', 'w':'ไ', 'e':'ำ', 'r':'พ', 't':'ะ', 'y':'ั', 'u':'ี', 'i':'ร', 'o':'น', 'p':'ย', '[':'บ', ']':'ล', '\\':'ฃ',
    'Q':'๐', 'W':'"', 'E':'ฎ', 'R':'ฑ', 'T':'ธ', 'Y':'ํ', 'U':'๊', 'I':'ณ', 'O':'ฯ', 'P':'ญ', '{':'ฐ', '}':',', '|':'ฅ',
    // Row 3 & Shift Row 3
    'a':'ฟ', 's':'ห', 'd':'ก', 'f':'ด', 'g':'เ', 'h':'้', 'j':'่', 'k':'า', 'l':'ส', ';':'ว', "'":'ง',
    'A':'ฤ', 'S':'ฆ', 'D':'ฏ', 'F':'โ', 'G':'ฌ', 'H':'็', 'J':'๋', 'K':'ษ', 'L':'ศ', ':':'ซ', '"':'.',
    // Row 4 & Shift Row 4
    'z':'ผ', 'x':'ป', 'c':'แ', 'v':'อ', 'b':'ิ', 'n':'ื', 'm':'ท', ',':'ม', '.':'ใ', '/': 'ฝ',
    'Z':'(', 'X':')', 'C':'ฉ', 'V':'ฮ', 'B':'ฺ', 'N':'์', 'M':'?', '<':'ฒ', '>':'ฬ', '?':'ฃ',
    ' ': ' '
};

// สร้าง Map ขาเดียว (EN -> TH) แล้วทำ Invert สำหรับ (TH -> EN)
const reverseMap = Object.fromEntries(Object.entries(MAP).map(([k, v]) => [v, k]));

const input = popclip.input.text;
const thCount = (input.match(/[ก-๙เ-์]/g) || []).length;
const enCount = (input.match(/[a-zA-Z]/g) || []).length;

const result = input.split('').map(char => {
    if (enCount >= thCount) {
        return MAP[char] || char; // แปลงเป็นไทย
    } else {
        return reverseMap[char] || char; // แปลงเป็นอังกฤษ
    }
}).join('');

return result;
