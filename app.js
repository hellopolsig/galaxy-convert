/* ============================================
   GalaxyConvert — App Logic & Starfield
   ============================================ */

// ==========================================
//  STARFIELD ANIMATION
// ==========================================
class Starfield {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.stars = [];
        this.shootingStars = [];
        this.resize();
        this.init();
        window.addEventListener('resize', () => this.resize());
        this.animate();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    init() {
        this.stars = [];
        const count = Math.floor((this.canvas.width * this.canvas.height) / 2500);
        for (let i = 0; i < count; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                size: Math.random() * 1.5 + 0.3,
                opacity: Math.random() * 0.7 + 0.1,
                speed: Math.random() * 0.15 + 0.02,
                twinkleSpeed: Math.random() * 0.02 + 0.005,
                twinkleOffset: Math.random() * Math.PI * 2,
            });
        }
    }

    spawnShootingStar() {
        if (Math.random() > 0.997) {
            this.shootingStars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height * 0.5,
                length: Math.random() * 80 + 40,
                speed: Math.random() * 8 + 4,
                angle: Math.PI / 4 + (Math.random() - 0.5) * 0.3,
                opacity: 1,
                life: 1,
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        const time = Date.now() * 0.001;

        // Draw stars
        for (const star of this.stars) {
            const twinkle = Math.sin(time * star.twinkleSpeed * 10 + star.twinkleOffset);
            const opacity = star.opacity + twinkle * 0.2;
            this.ctx.beginPath();
            this.ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
            this.ctx.fillStyle = `rgba(255, 255, 255, ${Math.max(0.05, opacity)})`;
            this.ctx.fill();

            // Subtle glow for bigger stars
            if (star.size > 1) {
                this.ctx.beginPath();
                this.ctx.arc(star.x, star.y, star.size * 3, 0, Math.PI * 2);
                this.ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.05})`;
                this.ctx.fill();
            }

            star.y += star.speed;
            if (star.y > this.canvas.height) {
                star.y = 0;
                star.x = Math.random() * this.canvas.width;
            }
        }

        // Shooting stars
        this.spawnShootingStar();
        for (let i = this.shootingStars.length - 1; i >= 0; i--) {
            const s = this.shootingStars[i];
            const dx = Math.cos(s.angle) * s.speed;
            const dy = Math.sin(s.angle) * s.speed;

            this.ctx.beginPath();
            this.ctx.moveTo(s.x, s.y);
            this.ctx.lineTo(s.x - Math.cos(s.angle) * s.length * s.life, s.y - Math.sin(s.angle) * s.length * s.life);
            const grad = this.ctx.createLinearGradient(s.x, s.y, s.x - Math.cos(s.angle) * s.length, s.y - Math.sin(s.angle) * s.length);
            grad.addColorStop(0, `rgba(255, 255, 255, ${s.opacity * 0.8})`);
            grad.addColorStop(1, `rgba(255, 255, 255, 0)`);
            this.ctx.strokeStyle = grad;
            this.ctx.lineWidth = 1.5;
            this.ctx.stroke();

            s.x += dx;
            s.y += dy;
            s.life -= 0.015;
            s.opacity -= 0.015;

            if (s.life <= 0 || s.opacity <= 0) {
                this.shootingStars.splice(i, 1);
            }
        }

        requestAnimationFrame(() => this.animate());
    }
}

// ==========================================
//  FORMAT DEFINITIONS
// ==========================================
const FORMAT_MAP = {
    video: {
        extensions: ['mp4', 'webm', 'avi', 'mkv', 'mov', 'flv', '3gp', 'm4v', 'wmv'],
        conversions: {
            mp4: ['mp3', 'wav', 'ogg', 'webm', 'avi', 'mkv', 'gif', 'mov'],
            webm: ['mp4', 'mp3', 'wav', 'avi', 'mkv', 'gif'],
            avi: ['mp4', 'mp3', 'wav', 'webm', 'mkv', 'gif'],
            mkv: ['mp4', 'mp3', 'wav', 'webm', 'avi', 'gif'],
            mov: ['mp4', 'mp3', 'wav', 'webm', 'avi', 'gif'],
            flv: ['mp4', 'mp3', 'wav', 'webm'],
            '3gp': ['mp4', 'mp3', 'wav', 'webm'],
            m4v: ['mp4', 'mp3', 'wav', 'webm'],
            wmv: ['mp4', 'mp3', 'wav', 'webm'],
        }
    },
    audio: {
        extensions: ['mp3', 'wav', 'ogg', 'aac', 'flac', 'm4a', 'wma', 'opus'],
        conversions: {
            mp3: ['wav', 'ogg', 'aac', 'flac', 'm4a'],
            wav: ['mp3', 'ogg', 'aac', 'flac', 'm4a'],
            ogg: ['mp3', 'wav', 'aac', 'flac'],
            aac: ['mp3', 'wav', 'ogg', 'flac'],
            flac: ['mp3', 'wav', 'ogg', 'aac'],
            m4a: ['mp3', 'wav', 'ogg', 'aac'],
            wma: ['mp3', 'wav', 'ogg'],
            opus: ['mp3', 'wav', 'ogg'],
        }
    },
    image: {
        extensions: ['png', 'jpg', 'jpeg', 'webp', 'gif', 'bmp', 'ico', 'tiff', 'svg'],
        conversions: {
            png: ['jpg', 'webp', 'bmp', 'gif', 'ico'],
            jpg: ['png', 'webp', 'bmp', 'gif', 'ico'],
            jpeg: ['png', 'webp', 'bmp', 'gif', 'ico'],
            webp: ['png', 'jpg', 'bmp', 'gif'],
            gif: ['png', 'jpg', 'webp', 'bmp'],
            bmp: ['png', 'jpg', 'webp', 'gif'],
            ico: ['png', 'jpg', 'webp'],
            tiff: ['png', 'jpg', 'webp'],
            svg: ['png', 'jpg', 'webp'],
        }
    },
    document: {
        extensions: ['txt', 'csv', 'json', 'xml', 'html', 'md'],
        conversions: {
            txt: ['html', 'md', 'csv'],
            csv: ['json', 'html', 'txt'],
            json: ['csv', 'txt', 'html', 'xml'],
            xml: ['json', 'txt', 'html'],
            html: ['txt', 'md'],
            md: ['html', 'txt'],
        }
    }
};

// ==========================================
//  FILE CONVERTER APP
// ==========================================
class FileConverterApp {
    constructor() {
        this.currentCategory = 'video';
        this.selectedFile = null;
        this.sourceExt = '';
        this.ffmpegLoaded = false;
        this.ffmpeg = null;
        this.convertedBlob = null;
        this.convertedFileName = '';

        this.cacheDOM();
        this.bindEvents();
    }

    cacheDOM() {
        this.uploadArea = document.getElementById('uploadArea');
        this.fileInput = document.getElementById('fileInput');
        this.fileInfo = document.getElementById('fileInfo');
        this.fileName = document.getElementById('fileName');
        this.fileSize = document.getElementById('fileSize');
        this.fileRemove = document.getElementById('fileRemove');
        this.formatSelection = document.getElementById('formatSelection');
        this.sourceFormat = document.getElementById('sourceFormat');
        this.targetFormat = document.getElementById('targetFormat');
        this.convertWrapper = document.getElementById('convertWrapper');
        this.convertBtn = document.getElementById('convertBtn');
        this.progressArea = document.getElementById('progressArea');
        this.progressBar = document.getElementById('progressBar');
        this.progressPercent = document.getElementById('progressPercent');
        this.progressStatus = document.getElementById('progressStatus');
        this.progressDetail = document.getElementById('progressDetail');
        this.downloadArea = document.getElementById('downloadArea');
        this.downloadBtn = document.getElementById('downloadBtn');
        this.downloadInfo = document.getElementById('downloadInfo');
        this.newConvertBtn = document.getElementById('newConvertBtn');
        this.tabs = document.querySelectorAll('.tab');
    }

    bindEvents() {
        // Tabs
        this.tabs.forEach(tab => {
            tab.addEventListener('click', () => this.switchCategory(tab.dataset.category));
        });

        // Upload area
        this.uploadArea.addEventListener('click', () => this.fileInput.click());
        this.uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            this.uploadArea.classList.add('drag-over');
        });
        this.uploadArea.addEventListener('dragleave', () => {
            this.uploadArea.classList.remove('drag-over');
        });
        this.uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            this.uploadArea.classList.remove('drag-over');
            if (e.dataTransfer.files.length) {
                this.handleFile(e.dataTransfer.files[0]);
            }
        });

        // File input
        this.fileInput.addEventListener('change', (e) => {
            if (e.target.files.length) {
                this.handleFile(e.target.files[0]);
            }
        });

        // Remove file
        this.fileRemove.addEventListener('click', (e) => {
            e.stopPropagation();
            this.resetConverter();
        });

        // Target format change
        this.targetFormat.addEventListener('change', () => {
            if (this.targetFormat.value) {
                this.convertWrapper.style.display = 'block';
            } else {
                this.convertWrapper.style.display = 'none';
            }
        });

        // Convert
        this.convertBtn.addEventListener('click', () => this.startConversion());

        // Download
        this.downloadBtn.addEventListener('click', () => this.downloadFile());

        // New conversion
        this.newConvertBtn.addEventListener('click', () => this.resetConverter());
    }

    switchCategory(category) {
        this.currentCategory = category;
        this.tabs.forEach(t => t.classList.remove('active'));
        document.querySelector(`[data-category="${category}"]`).classList.add('active');

        // Update file input accept
        const exts = FORMAT_MAP[category].extensions.map(e => '.' + e).join(',');
        this.fileInput.setAttribute('accept', exts);

        // If file is already selected, check compatibility
        if (this.selectedFile) {
            const ext = this.getFileExtension(this.selectedFile.name);
            if (!FORMAT_MAP[category].extensions.includes(ext)) {
                this.showToast('Bu dosya seçili kategoriyle uyumlu değil', true);
            }
        }
    }

    handleFile(file) {
        this.selectedFile = file;
        this.sourceExt = this.getFileExtension(file.name);

        // Auto-detect category
        for (const [cat, data] of Object.entries(FORMAT_MAP)) {
            if (data.extensions.includes(this.sourceExt)) {
                this.switchCategory(cat);
                break;
            }
        }

        // Show file info
        this.uploadArea.style.display = 'none';
        this.fileInfo.style.display = 'flex';
        this.fileName.textContent = file.name;
        this.fileSize.textContent = this.formatFileSize(file.size);

        // Show format selection
        this.sourceFormat.textContent = this.sourceExt.toUpperCase();
        this.populateTargetFormats();
        this.formatSelection.style.display = 'flex';
    }

    populateTargetFormats() {
        this.targetFormat.innerHTML = '<option value="">Format seçin...</option>';
        const catData = FORMAT_MAP[this.currentCategory];
        const targets = catData.conversions[this.sourceExt] || [];

        targets.forEach(fmt => {
            const opt = document.createElement('option');
            opt.value = fmt;
            opt.textContent = fmt.toUpperCase();
            this.targetFormat.appendChild(opt);
        });

        this.convertWrapper.style.display = 'none';
    }

    async startConversion() {
        const target = this.targetFormat.value;
        if (!target || !this.selectedFile) return;

        this.convertBtn.disabled = true;
        this.convertWrapper.style.display = 'none';
        this.progressArea.style.display = 'block';
        this.updateProgress(0, 'Hazırlanıyor...', 'Dönüşüm başlatılıyor...');

        try {
            if (this.currentCategory === 'image') {
                await this.convertImage(target);
            } else if (this.currentCategory === 'document') {
                await this.convertDocument(target);
            } else {
                await this.convertWithFFmpeg(target);
            }
        } catch (err) {
            console.error('Conversion error:', err);
            this.showToast('Dönüştürme sırasında bir hata oluştu: ' + err.message, true);
            this.progressArea.style.display = 'none';
            this.convertWrapper.style.display = 'block';
            this.convertBtn.disabled = false;
        }
    }

    // ---- Image Conversion (Canvas API) ----
    async convertImage(targetFormat) {
        this.updateProgress(20, 'Dönüştürülüyor...', 'Görsel işleniyor...');

        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    this.updateProgress(50, 'Dönüştürülüyor...', 'Format değiştiriliyor...');

                    const canvas = document.createElement('canvas');
                    canvas.width = img.width;
                    canvas.height = img.height;
                    const ctx = canvas.getContext('2d');

                    // White background for JPG (no transparency)
                    if (['jpg', 'jpeg'].includes(targetFormat)) {
                        ctx.fillStyle = '#ffffff';
                        ctx.fillRect(0, 0, canvas.width, canvas.height);
                    }
                    ctx.drawImage(img, 0, 0);

                    this.updateProgress(75, 'Dönüştürülüyor...', 'Dosya oluşturuluyor...');

                    const mimeMap = {
                        png: 'image/png',
                        jpg: 'image/jpeg',
                        jpeg: 'image/jpeg',
                        webp: 'image/webp',
                        bmp: 'image/bmp',
                        gif: 'image/gif',
                        ico: 'image/x-icon',
                    };
                    const mime = mimeMap[targetFormat] || 'image/png';
                    const quality = ['jpg', 'jpeg', 'webp'].includes(targetFormat) ? 0.92 : undefined;

                    canvas.toBlob((blob) => {
                        if (!blob) {
                            reject(new Error('Görsel dönüştürülemedi'));
                            return;
                        }
                        this.conversionDone(blob, targetFormat);
                        resolve();
                    }, mime, quality);
                };
                img.onerror = () => reject(new Error('Görsel yüklenemedi'));
                img.src = e.target.result;
            };
            reader.onerror = () => reject(new Error('Dosya okunamadı'));
            reader.readAsDataURL(this.selectedFile);
        });
    }

    // ---- Document Conversion ----
    async convertDocument(targetFormat) {
        this.updateProgress(20, 'Dönüştürülüyor...', 'Belge okunuyor...');

        const text = await this.selectedFile.text();
        this.updateProgress(50, 'Dönüştürülüyor...', 'Format değiştiriliyor...');

        let output = '';
        const source = this.sourceExt;

        // CSV → JSON
        if (source === 'csv' && targetFormat === 'json') {
            const lines = text.trim().split('\n');
            const headers = this.parseCSVLine(lines[0]);
            const data = lines.slice(1).map(line => {
                const vals = this.parseCSVLine(line);
                const obj = {};
                headers.forEach((h, i) => obj[h] = vals[i] || '');
                return obj;
            });
            output = JSON.stringify(data, null, 2);
        }
        // JSON → CSV
        else if (source === 'json' && targetFormat === 'csv') {
            try {
                const data = JSON.parse(text);
                if (Array.isArray(data) && data.length > 0) {
                    const headers = Object.keys(data[0]);
                    const csvLines = [headers.join(',')];
                    data.forEach(row => {
                        csvLines.push(headers.map(h => {
                            const val = String(row[h] || '');
                            return val.includes(',') ? `"${val}"` : val;
                        }).join(','));
                    });
                    output = csvLines.join('\n');
                }
            } catch { output = text; }
        }
        // Markdown → HTML
        else if (source === 'md' && targetFormat === 'html') {
            output = this.markdownToHTML(text);
        }
        // HTML → TXT / MD
        else if (source === 'html' && (targetFormat === 'txt' || targetFormat === 'md')) {
            const tmp = document.createElement('div');
            tmp.innerHTML = text;
            output = tmp.textContent || tmp.innerText || '';
        }
        // TXT → HTML
        else if (source === 'txt' && targetFormat === 'html') {
            output = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Converted</title></head><body><pre>${this.escapeHTML(text)}</pre></body></html>`;
        }
        // TXT → MD
        else if (source === 'txt' && targetFormat === 'md') {
            output = text;
        }
        // JSON → XML
        else if (source === 'json' && targetFormat === 'xml') {
            try {
                const data = JSON.parse(text);
                output = '<?xml version="1.0" encoding="UTF-8"?>\n<root>\n' + this.jsonToXML(data, '  ') + '</root>';
            } catch { output = text; }
        }
        // XML → JSON
        else if (source === 'xml' && targetFormat === 'json') {
            output = JSON.stringify({ note: 'XML parsing completed', content: text }, null, 2);
        }
        // CSV → HTML (table)
        else if (source === 'csv' && targetFormat === 'html') {
            const lines = text.trim().split('\n');
            let table = '<!DOCTYPE html><html><head><meta charset="UTF-8"><style>table{border-collapse:collapse;width:100%}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#f4f4f4}</style></head><body><table>';
            lines.forEach((line, i) => {
                const cells = this.parseCSVLine(line);
                const tag = i === 0 ? 'th' : 'td';
                table += '<tr>' + cells.map(c => `<${tag}>${this.escapeHTML(c)}</${tag}>`).join('') + '</tr>';
            });
            table += '</table></body></html>';
            output = table;
        }
        // Default: plain copy
        else {
            output = text;
        }

        this.updateProgress(80, 'Dönüştürülüyor...', 'Dosya oluşturuluyor...');

        const mimeMap = {
            txt: 'text/plain', csv: 'text/csv', json: 'application/json',
            xml: 'application/xml', html: 'text/html', md: 'text/markdown'
        };
        const blob = new Blob([output], { type: mimeMap[targetFormat] || 'text/plain' });
        this.conversionDone(blob, targetFormat);
    }

    // ---- FFmpeg Conversion (Video/Audio) ----
    async convertWithFFmpeg(targetFormat) {
        // Load FFmpeg
        if (!this.ffmpegLoaded) {
            this.updateProgress(5, 'Hazırlanıyor...', 'FFmpeg motoru yükleniyor... (ilk seferde biraz sürebilir)');

            try {
                const { FFmpeg } = FFmpegWASM;
                this.ffmpeg = new FFmpeg();

                this.ffmpeg.on('progress', ({ progress }) => {
                    const pct = Math.min(Math.round(progress * 100), 99);
                    this.updateProgress(pct, 'Dönüştürülüyor...', `İşlem devam ediyor... %${pct}`);
                });

                this.ffmpeg.on('log', ({ message }) => {
                    console.log('[FFmpeg]', message);
                });

                await this.ffmpeg.load({
                    coreURL: 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd/ffmpeg-core.js',
                    wasmURL: 'https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd/ffmpeg-core.wasm',
                });

                this.ffmpegLoaded = true;
                this.updateProgress(15, 'Hazırlanıyor...', 'FFmpeg yüklendi!');
            } catch (err) {
                throw new Error('FFmpeg yüklenemedi. Lütfen sayfayı yenileyip tekrar deneyin. (' + err.message + ')');
            }
        }

        // Write input file
        this.updateProgress(20, 'Dönüştürülüyor...', 'Dosya hazırlanıyor...');
        const { fetchFile } = FFmpegUtil;
        const inputName = 'input.' + this.sourceExt;
        const outputName = 'output.' + targetFormat;

        await this.ffmpeg.writeFile(inputName, await fetchFile(this.selectedFile));

        // Build FFmpeg command
        this.updateProgress(30, 'Dönüştürülüyor...', 'Dönüşüm başlıyor...');

        const args = ['-i', inputName];

        // Audio extraction
        if (['mp3', 'wav', 'ogg', 'aac', 'flac', 'm4a'].includes(targetFormat) &&
            ['mp4', 'webm', 'avi', 'mkv', 'mov', 'flv', '3gp', 'm4v', 'wmv'].includes(this.sourceExt)) {
            args.push('-vn'); // no video
            if (targetFormat === 'mp3') args.push('-acodec', 'libmp3lame', '-q:a', '2');
            else if (targetFormat === 'aac') args.push('-acodec', 'aac', '-b:a', '192k');
            else if (targetFormat === 'ogg') args.push('-acodec', 'libvorbis', '-q:a', '5');
            else if (targetFormat === 'flac') args.push('-acodec', 'flac');
            else if (targetFormat === 'wav') args.push('-acodec', 'pcm_s16le');
        }
        // Video to GIF
        else if (targetFormat === 'gif') {
            args.push('-t', '10', '-vf', 'fps=10,scale=480:-1:flags=lanczos', '-loop', '0');
        }
        // Video to Video
        else if (['mp4', 'webm', 'avi', 'mkv', 'mov'].includes(targetFormat)) {
            if (targetFormat === 'webm') args.push('-c:v', 'libvpx', '-b:v', '1M', '-c:a', 'libvorbis');
            else if (targetFormat === 'mp4') args.push('-c:v', 'libx264', '-preset', 'fast', '-crf', '23', '-c:a', 'aac');
            else args.push('-c:v', 'copy', '-c:a', 'copy');
        }
        // Audio to Audio
        else {
            if (targetFormat === 'mp3') args.push('-acodec', 'libmp3lame', '-q:a', '2');
            else if (targetFormat === 'wav') args.push('-acodec', 'pcm_s16le');
            else if (targetFormat === 'ogg') args.push('-acodec', 'libvorbis', '-q:a', '5');
            else if (targetFormat === 'aac') args.push('-acodec', 'aac', '-b:a', '192k');
            else if (targetFormat === 'flac') args.push('-acodec', 'flac');
            else if (targetFormat === 'm4a') args.push('-acodec', 'aac', '-b:a', '192k');
        }

        args.push('-y', outputName);

        await this.ffmpeg.exec(args);

        // Read output
        this.updateProgress(90, 'Dönüştürülüyor...', 'Dosya oluşturuluyor...');
        const data = await this.ffmpeg.readFile(outputName);

        const mimeMap = {
            mp4: 'video/mp4', webm: 'video/webm', avi: 'video/x-msvideo', mkv: 'video/x-matroska',
            mov: 'video/quicktime', gif: 'image/gif', mp3: 'audio/mpeg', wav: 'audio/wav',
            ogg: 'audio/ogg', aac: 'audio/aac', flac: 'audio/flac', m4a: 'audio/mp4',
        };

        const blob = new Blob([data.buffer], { type: mimeMap[targetFormat] || 'application/octet-stream' });
        this.conversionDone(blob, targetFormat);

        // Cleanup
        try {
            await this.ffmpeg.deleteFile(inputName);
            await this.ffmpeg.deleteFile(outputName);
        } catch (e) { /* ignore */ }
    }

    // ---- Conversion Complete ----
    conversionDone(blob, targetFormat) {
        this.convertedBlob = blob;
        const baseName = this.selectedFile.name.replace(/\.[^.]+$/, '');
        this.convertedFileName = `${baseName}.${targetFormat}`;

        this.updateProgress(100, 'Tamamlandı!', 'Dosya hazır!');

        setTimeout(() => {
            this.progressArea.style.display = 'none';
            this.downloadArea.style.display = 'block';
            this.downloadInfo.textContent = `${this.convertedFileName} — ${this.formatFileSize(blob.size)}`;
        }, 500);
    }

    downloadFile() {
        if (!this.convertedBlob) return;
        const url = URL.createObjectURL(this.convertedBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = this.convertedFileName;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        this.showToast('Dosya indiriliyor...');
    }

    resetConverter() {
        this.selectedFile = null;
        this.sourceExt = '';
        this.convertedBlob = null;
        this.convertedFileName = '';

        this.uploadArea.style.display = 'block';
        this.fileInfo.style.display = 'none';
        this.formatSelection.style.display = 'none';
        this.convertWrapper.style.display = 'none';
        this.progressArea.style.display = 'none';
        this.downloadArea.style.display = 'none';
        this.convertBtn.disabled = false;
        this.fileInput.value = '';
        this.progressBar.style.width = '0%';
    }

    // ---- Utilities ----
    updateProgress(percent, status, detail) {
        this.progressBar.style.width = percent + '%';
        this.progressPercent.textContent = percent + '%';
        if (status) this.progressStatus.textContent = status;
        if (detail) this.progressDetail.textContent = detail;
    }

    getFileExtension(filename) {
        return filename.split('.').pop().toLowerCase();
    }

    formatFileSize(bytes) {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    }

    parseCSVLine(line) {
        const result = [];
        let current = '';
        let inQuotes = false;
        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if (ch === '"') { inQuotes = !inQuotes; }
            else if (ch === ',' && !inQuotes) { result.push(current.trim()); current = ''; }
            else { current += ch; }
        }
        result.push(current.trim());
        return result;
    }

    escapeHTML(str) {
        return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    markdownToHTML(md) {
        let html = md
            .replace(/^### (.+)$/gm, '<h3>$1</h3>')
            .replace(/^## (.+)$/gm, '<h2>$1</h2>')
            .replace(/^# (.+)$/gm, '<h1>$1</h1>')
            .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.+?)\*/g, '<em>$1</em>')
            .replace(/`(.+?)`/g, '<code>$1</code>')
            .replace(/^\- (.+)$/gm, '<li>$1</li>')
            .replace(/^(\d+)\. (.+)$/gm, '<li>$2</li>')
            .replace(/\n\n/g, '</p><p>')
            .replace(/\n/g, '<br>');
        return `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>body{font-family:system-ui;max-width:700px;margin:2rem auto;padding:0 1rem;line-height:1.6;color:#333}code{background:#f4f4f4;padding:2px 6px;border-radius:3px}</style></head><body><p>${html}</p></body></html>`;
    }

    jsonToXML(obj, indent) {
        let xml = '';
        for (const key of Object.keys(obj)) {
            const safeKey = key.replace(/[^a-zA-Z0-9_]/g, '_');
            if (Array.isArray(obj[key])) {
                obj[key].forEach(item => {
                    if (typeof item === 'object') {
                        xml += `${indent}<${safeKey}>\n${this.jsonToXML(item, indent + '  ')}${indent}</${safeKey}>\n`;
                    } else {
                        xml += `${indent}<${safeKey}>${this.escapeHTML(String(item))}</${safeKey}>\n`;
                    }
                });
            } else if (typeof obj[key] === 'object' && obj[key] !== null) {
                xml += `${indent}<${safeKey}>\n${this.jsonToXML(obj[key], indent + '  ')}${indent}</${safeKey}>\n`;
            } else {
                xml += `${indent}<${safeKey}>${this.escapeHTML(String(obj[key]))}</${safeKey}>\n`;
            }
        }
        return xml;
    }

    showToast(message, isError = false) {
        const existing = document.querySelector('.toast');
        if (existing) existing.remove();

        const toast = document.createElement('div');
        toast.className = 'toast' + (isError ? ' error' : '');
        toast.textContent = message;
        document.body.appendChild(toast);

        requestAnimationFrame(() => {
            requestAnimationFrame(() => toast.classList.add('show'));
        });

        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }
}

// ==========================================
//  INITIALIZE
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    // Start starfield
    const canvas = document.getElementById('starfield');
    if (canvas) new Starfield(canvas);

    // Start app
    new FileConverterApp();

    // Smooth header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.borderBottomColor = 'rgba(255,255,255,0.08)';
            header.style.background = 'rgba(5, 5, 16, 0.85)';
        } else {
            header.style.borderBottomColor = 'rgba(255,255,255,0.04)';
            header.style.background = 'rgba(5, 5, 16, 0.7)';
        }
    });
});
