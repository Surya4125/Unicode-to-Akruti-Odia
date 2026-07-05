// Unicode to Akruti Odia Converter
// Main conversion logic for transforming Unicode Odia text to Akruti ASCII
// NOTE: relies on unicodeToAkrutiCharMap and yuktakshar being defined
// globally by mappings.js, which must be loaded BEFORE this file
// (see index.html - plain <script> tags, no type="module").

class UnicodeToAkrutiConverter {
    constructor() {
        this.charMap = unicodeToAkrutiCharMap;
        this.conjunctMap = yuktakshar;
    }

    /**
     * Convert Unicode Odia text to Akruti ASCII
     * @param {string} unicodeText - Input Unicode Odia text
     * @returns {string} - Converted Akruti ASCII text
     */
    convert(unicodeText) {
        if (!unicodeText) return '';
        
        let str = unicodeText;
        
        // Apply all preprocessing rules
        str = this.preprocessText(str);
        
        // Apply character mappings
        str = this.applyCharacterMappings(str);
        
        // Apply conjunct mappings
        str = this.applyConjunctMappings(str);
        
        // Final cleanup
        str = this.finalCleanup(str);
        
        return str;
    }

    /**
     * Preprocess text with special rules - EXACT from original
     */
    preprocessText(str) {
        // convert all combined ଵ (\u0B35) to ୱ \u0B71 ) 
        str = str.replace(/\u0B4D\u0B35/g, "\u0B4D\u0B71"); 
        // Handle ସ୍ବାଦ, leave ର୍‌ and ବ୍‌ out of it , ବ is for ତିବ୍ବତ
        str = str.replace(/([କଖଗଘଚଛଜଝଟଠଡଜଢଝଣତଥଦଧନପଫଭମଯଲଳଵଶଷସହକ୍ଷଜ୍ଞୟ])([୍])ବ/g, "$1$2\u0B71");

        //now convert all ଵ (\u0B35) to ବ
        str = str.replace(/ଵ/g, "ବ");

        //case of ନ୍ତ୍ର୍ୟ as in ସ୍ଵାତନ୍ତ୍ର୍ୟ, complicated case, therefore plain hack
        str = str.replace(/\u0B28\u0B4D\u0B24\u0B4D\u0B30\u0B4D\u0B5F/g, "ªý");

        // case of ବାତ୍ସଲ୍ଯ, ଯ is used in case of ୟ, leave ର out of it, otherwise it will fail କାର୍ଯ୍ୟକ୍ରମ
        str = str.replace(/([କଖଗଘଚଛଜଝଟଠଡଜଢଝଣତଥଦଧନପଫବଭମଯଲଳଵଶଷସହକ୍ଷଜ୍ଞୟ])([୍])ଯ/g, "$1$2ୟ");

        // convert ଥି and ଧି inside Yuktakshar to ଥ ି and ଧ ି , 
        // This is required for ସ୍ଥିତ, ବର୍ଦ୍ଧିତ etc. Handled them again with yuktakshar
        str = str.replace(/\u0B4D\u0B25\u0B3F/g, "\u0B4D[ò"); // ୍ ଥ ି to akrtuti  ୍ ଥ ି
        str = str.replace(/\u0B4D\u0B27\u0B3F/g, "\u0B4D]ò"); //  ୍ ଧ ି to akruti  ୍ ଧ ି
        
        // Handle reph (half r) ସର୍ବେ ଅର୍ଜେ ଅର୍ଜ୍ଜେ ସର୍ଶ୍ମେ ବର୍ଷେ ପରିବର୍ତ୍ତେ ସର୍ବ ଦର୍ପ୍ପ ଆର୍ତ୍ତତ୍ରାଣ କର୍ତ୍ତୃପକ୍ଷ ଦୁର୍ଦ୍ଦକ୍ଷ
        str = str.replace(/ର୍([କଖଗଘଚଛଜଝଟଠଡଜଢଝଣତଥଦଧନପଫବଭମଯରଲଳଵଶଷସହକ୍ଷଜ୍ଞୟ])([୍])([କଖଗଘଚଛଜଝଟଠଡଜଢଝଣତଥଦଧନପଫବଭମଯରଲଳଵଶଷସହକ୍ଷଜ୍ଞୟ])/g, "$1$2$3ð");
        str = str.replace(/ର୍([କଖଗଘଚଛଜଝଟଠଡଜଢଝଣତଥଦଧନପଫବଭମଯରଲଳଵଶଷସହକ୍ଷଜ୍ଞୟ])([ାିୀୁୂୃେୈୋୌଂଁ]*)/g, "$1$2ð");

        // following statements for adjusting position of ai, o and au maatraas.
        str = str.replace(/ୈ/g, "ù÷");
        str = str.replace(/ୋ/g, "ùା");
        str = str.replace(/ୌ/g, "ùø");

        // Handling େ karo
        str = str.replace(/େ/g, "ù"); 
        str = str.replace(/([୍])([କଖଗଘଚଛଜଝଟଠଡଜଢଝଣତଥନପଫବଭମୟରଲବୱଶଷସହକ୍ଷଜଳ])([ù])/g, "$3$1$2");
        str = str.replace(/(.)(.)([ð])([ù])/g, "$4$1$2$3"); // Handling ସର୍ଶ୍ମେ ବର୍ଷେ ପରିବର୍ତ୍ତେ etc.
        str = str.replace(/([କଖଗଘଙଚଛଜଝଞଟଠଡଜଢଝଣତଥଦଧନପଫବଭମଯୟରଲବୱଶଷସହକ୍ଷଜଳ])([ù])/g, "$2$1");

        // Adjustment of ଡ଼ . at times nukta character is attached with ଡ though ଡ଼ is available
        // Handle ଡ଼େ, ଢ଼େ first
        str = str.replace(/\u0B21\u0B3Cù/g, "ùWÿ"); // ଡ followed by ଼ followed by େ to ଡ଼େ
        str = str.replace(/\u0B22\u0B3Cù/g, "ùXÿ"); // ଢ folllowed by ଼ followed by େ to ଢ଼େ 
        str = str.replace(/\u0B21\u0B3C/g, "Wÿ"); // ଡ followed by ଼ to ଡ଼
        str = str.replace(/\u0B22\u0B3C/g, "Xÿ"); // ଢ folllowed by ଼ to ଢ଼ 
        
        return str;
    }

    /**
     * Apply basic character mappings
     */
    applyCharacterMappings(str) {
        //replacement using the text array object
        for (let i = 0; i < this.charMap.length - 1; i = i + 2) {
            if (str.includes(this.charMap[i])) {
                const toBeReplaced = new RegExp(this.charMap[i], "g");
                str = str.replace(toBeReplaced, this.charMap[i + 1]);
            }
        }
        return str;
    }

    /**
     * Apply conjunct (yuktakshar) mappings
     */
    applyConjunctMappings(str) {
        //adjustment of yuktakshar
        Object.keys(this.conjunctMap).forEach(key => {
            str = str.split(key).join(this.conjunctMap[key]);
        });
        
        // run again.. in case you miss few
        Object.keys(this.conjunctMap).forEach(key => {
            str = str.split(key).join(this.conjunctMap[key]);
        });
        
        return str;
    }

    /**
     * Final cleanup operations
     */
    finalCleanup(str) {
        // And finally, replace | with purnachheda... somehow it's popular to use | as purnachheda
        str = str.split(' |').join("ö");
        
        return str;
    }

    /**
     * Get statistics about the conversion
     */
    getStats(originalText, convertedText) {
        return {
            originalChars: originalText.length,
            convertedChars: convertedText.length,
            originalWords: originalText.split(/\s+/).filter(word => word.length > 0).length,
            convertedWords: convertedText.split(/\s+/).filter(word => word.length > 0).length
        };
    }
}

// UI Controller
class ConverterUI {
    constructor() {
        this.converter = new UnicodeToAkrutiConverter();
        this.initializeElements();
        this.bindEvents();
        this.initializeStats();
    }

    initializeElements() {
        this.unicodeInput = document.getElementById('unicode-input');
        this.akrutiOutput = document.getElementById('akruti-output');
        this.convertBtn = document.getElementById('convert-btn');
        this.clearBtn = document.getElementById('clear-btn');
        this.swapBtn = document.getElementById('swap-btn');
        this.copyBtn = document.getElementById('copy-btn');
        this.downloadBtn = document.getElementById('download-btn');
        
        // Stats elements
        this.inputWords = document.getElementById('input-words');
        this.inputChars = document.getElementById('input-chars');
        this.outputWords = document.getElementById('output-words');
        this.outputChars = document.getElementById('output-chars');
        
        // Toast
        this.toast = document.getElementById('toast');
    }

    bindEvents() {
        this.convertBtn.addEventListener('click', () => this.convert());
        this.clearBtn.addEventListener('click', () => this.clear());
        this.swapBtn.addEventListener('click', () => this.swap());
        this.copyBtn.addEventListener('click', () => this.copyOutput());
        this.downloadBtn.addEventListener('click', () => this.downloadOutput());

        // Just update the word/char counters as the user types.
        // Conversion only happens when the Convert button is clicked.
        this.unicodeInput.addEventListener('input', () => {
            this.updateInputStats();
        });
    }

    initializeStats() {
        this.updateInputStats();
        this.updateOutputStats();
    }

    convert(showToast = true) {
        const unicodeText = this.unicodeInput.value;
        
        if (!unicodeText.trim()) {
            this.showToast('Please enter some Unicode Odia text', 'warning');
            return;
        }

        try {
            this.convertBtn.classList.add('loading');
            this.convertBtn.disabled = true;
            
            const akrutiText = this.converter.convert(unicodeText);
            this.akrutiOutput.value = akrutiText;
            
            this.updateOutputStats();
            
            if (showToast) {
                this.showToast('Conversion completed successfully!', 'success');
            }
        } catch (error) {
            console.error('Conversion error:', error);
            this.showToast('Error during conversion', 'error');
        } finally {
            this.convertBtn.classList.remove('loading');
            this.convertBtn.disabled = false;
        }
    }

    clear() {
        this.unicodeInput.value = '';
        this.akrutiOutput.value = '';
        this.updateInputStats();
        this.updateOutputStats();
        this.unicodeInput.focus();
        this.showToast('All fields cleared', 'info');
    }

    swap() {
        const temp = this.unicodeInput.value;
        this.unicodeInput.value = this.akrutiOutput.value;
        this.akrutiOutput.value = temp;
        this.updateInputStats();
        this.updateOutputStats();
        this.showToast('Content swapped', 'info');
    }

    copyOutput() {
        if (!this.akrutiOutput.value) {
            this.showToast('No output to copy', 'warning');
            return;
        }

        this.akrutiOutput.select();
        document.execCommand('copy');
        this.showToast('Output copied to clipboard!', 'success');
    }

    downloadOutput() {
        if (!this.akrutiOutput.value) {
            this.showToast('No output to download', 'warning');
            return;
        }

        const blob = new Blob([this.akrutiOutput.value], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `akruti-text-${new Date().toISOString().slice(0, 10)}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        this.showToast('File downloaded successfully!', 'success');
    }

    updateInputStats() {
        const text = this.unicodeInput.value;
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const chars = text.length;
        
        this.inputWords.textContent = words;
        this.inputChars.textContent = chars;
    }

    updateOutputStats() {
        const text = this.akrutiOutput.value;
        const words = text.trim() ? text.trim().split(/\s+/).length : 0;
        const chars = text.length;
        
        this.outputWords.textContent = words;
        this.outputChars.textContent = chars;
    }

    showToast(message, type = 'info') {
        this.toast.textContent = message;
        this.toast.className = 'toast show';
        
        // Set color based on type
        const colors = {
            success: '#16a34a',
            error: '#dc2626',
            warning: '#f59e0b',
            info: '#2563eb'
        };
        
        this.toast.style.background = colors[type] || colors.info;
        
        setTimeout(() => {
            this.toast.classList.remove('show');
        }, 3000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ConverterUI();
});
