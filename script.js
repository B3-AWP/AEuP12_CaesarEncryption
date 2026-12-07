document.addEventListener('DOMContentLoaded', () => {
    // DOM-Elemente abrufen
    const plaintextInput = document.getElementById('plaintext');
    const ciphertextInput = document.getElementById('ciphertext');
    const shiftSlider = document.getElementById('shift');
    const shiftValueDisplay = document.getElementById('shift-value');
    const outerWheel = document.getElementById('outer-wheel');
    const innerWheel = document.getElementById('inner-wheel');
    const pairDisplay = document.getElementById('pair');
    const hint = document.getElementById('hint');

    const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const SVG_NS = 'http://www.w3.org/2000/svg';

    // Buchstaben gleichmäßig auf einen Ring setzen (A oben, im Uhrzeigersinn)
    function drawLetters(group, radius, cssClass) {
        for (let i = 0; i < ALPHABET.length; i++) {
            const angle = i * 360 / ALPHABET.length;
            const text = document.createElementNS(SVG_NS, 'text');
            text.setAttribute('x', 100);
            text.setAttribute('y', 100 - radius);
            text.setAttribute('class', cssClass);
            text.setAttribute('transform', `rotate(${angle} 100 100)`);
            text.textContent = ALPHABET[i];
            group.appendChild(text);
        }
    }

    function caesarCipher(str, shift, mode) {
        if (mode === 'decrypt') {
            shift = (26 - shift) % 26;
        }

        return str.split('').map(char => {
            const charCode = char.charCodeAt(0);

            if (charCode >= 65 && charCode <= 90) {
                return String.fromCharCode(((charCode - 65 + shift) % 26) + 65);
            }
            else if (charCode >= 97 && charCode <= 122) {
                return String.fromCharCode(((charCode - 97 + shift) % 26) + 97);
            }
            else {
                return char;
            }
        }).join('');
    }

    // Hinweis zeigen, sobald Zeichen außer A-Z und Leerraum vorkommen
    function updateHint(text) {
        hint.hidden = !/[^A-Za-z\s]/.test(text);
    }

    function updateShiftDisplayAndWheel() {
        const shift = parseInt(shiftSlider.value, 10);
        shiftValueDisplay.textContent = shift;
        const angle = -(shift / 26) * 360;
        innerWheel.style.transform = `rotate(${angle}deg)`;
        pairDisplay.textContent = `A wird zu ${ALPHABET[shift]}`;
    }

    function handleEncrypt() {
        const shift = parseInt(shiftSlider.value, 10);
        const plaintext = plaintextInput.value;
        ciphertextInput.value = caesarCipher(plaintext, shift, 'encrypt');
        updateHint(plaintext);
    }

    function handleDecrypt() {
        const shift = parseInt(shiftSlider.value, 10);
        const ciphertext = ciphertextInput.value;
        plaintextInput.value = caesarCipher(ciphertext, shift, 'decrypt');
        updateHint(ciphertext);
    }

    function handleShiftChange() {
        updateShiftDisplayAndWheel();
        handleEncrypt();
    }

    plaintextInput.addEventListener('input', handleEncrypt);
    ciphertextInput.addEventListener('input', handleDecrypt);
    shiftSlider.addEventListener('input', handleShiftChange);

    drawLetters(outerWheel, 86, 'wheel-text-outer');
    drawLetters(innerWheel, 61, 'wheel-text-inner');
    updateShiftDisplayAndWheel();
});
