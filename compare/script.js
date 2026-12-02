document.getElementById('original-file').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) handleFileUpload(file, 'original');
});

document.getElementById('modified-file').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) handleFileUpload(file, 'modified');
});

document.getElementById('compare-btn').addEventListener('click', compareTexts);

function handleFileUpload(file, targetId) {
    if (!file.name.match(/\.docx$/i)) {
        alert('请上传.docx格式的Word文档');
        return;
    }

    const reader = new FileReader();
    reader.onload = function(loadEvent) {
        const arrayBuffer = loadEvent.target.result;
        
        mammoth.extractRawText({arrayBuffer: arrayBuffer})
            .then(result => {
                document.getElementById(targetId).value = result.value;
            })
            .catch(error => {
                console.error(error);
                alert('文件读取失败：' + error.message);
            });
    };
    
    reader.readAsArrayBuffer(file);
}

function compareTexts() {
    const original = document.getElementById('original').value;
    const modified = document.getElementById('modified').value;
    
    const dmp = new diff_match_patch();
    const diffs = dmp.diff_main(original, modified);
    dmp.diff_cleanupSemantic(diffs);
    
    let stats = {
        additions: 0,
        deletions: 0,
        addedChars: 0,
        deletedChars: 0
    };
    
    const resultHtml = diffs.map(diff => {
        const [type, text] = diff;
        const escapedText = text
            .replace(/[&<>]/g, c => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;'
            })[c])
            .replace(/\n/g, '<br>')
            .replace(/ /g, '&nbsp;');
        
        switch(type) {
            case 1:
                stats.additions++;
                stats.addedChars += text.length;
                return `<span class="diff-add">${escapedText}</span>`;
            case -1:
                stats.deletions++;
                stats.deletedChars += text.length;
                return `<span class="diff-remove">${escapedText}</span>`;
            case 0:
                return escapedText;
        }
    }).join('');
    
    const statsHtml = `
        共有 ${stats.additions} 处新增（${stats.addedChars} 个字符），
        ${stats.deletions} 处删除（${stats.deletedChars} 个字符）
    `;
    document.getElementById('stats').innerHTML = statsHtml;
    document.getElementById('result').innerHTML = resultHtml;
}

// 初始化拖拽功能
function initDragAndDrop() {
    const dropAreas = ['original', 'modified'].map(id => ({
        element: document.getElementById(`${id}-drop-area`),
        inputId: id
    }));

    dropAreas.forEach(({element, inputId}) => {
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            element.addEventListener(eventName, preventDefaults, false);
        });

        function preventDefaults(e) {
            e.preventDefault();
            e.stopPropagation();
        }

        ['dragenter', 'dragover'].forEach(eventName => {
            element.addEventListener(eventName, () => {
                element.classList.add('dragover');
            });
        });

        ['dragleave', 'drop'].forEach(eventName => {
            element.addEventListener(eventName, () => {
                element.classList.remove('dragover');
            });
        });

        element.addEventListener('drop', (e) => {
            const file = e.dataTransfer.files[0];
            if (file) {
                if (!file.name.match(/\.docx$/i)) {
                    alert('请上传.docx格式的Word文档');
                    return;
                }
                handleFileUpload(file, inputId);
            }
        });
    });
}

initDragAndDrop(); 