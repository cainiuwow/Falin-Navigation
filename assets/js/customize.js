// customize.js
// 更新日期显示
function updateDate() {
    const dateElement = document.getElementById('current-date');
    // 只在首页（当前路径为根路径）且元素存在时更新日期
    if (dateElement) {
        const now = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' };
        const dateString = now.toLocaleDateString('zh-CN', options);
        dateElement.textContent = dateString;
    }
}

// 只在首页初始化日期更新
if (document.getElementById('current-date')) {
    // 页面加载时更新日期
    updateDate();
    // 每天更新一次日期
    setInterval(updateDate, 86400000); // 86400000毫秒 = 1天
}

$(document).ready(function () {
    // fix menu when passed
    $('.masthead').visibility({
        once: false,
        onBottomPassed: function () {
            $('.fixed.menu').transition('fade in');
        },
        onBottomPassedReverse: function () {
            $('.fixed.menu').transition('fade out');
        }
    });
// create sidebar and attach to menu open
    $('.ui.sidebar').sidebar('attach events', '.toc.item');
});

// masthead background
$('.ui.inverted.masthead.segment').addClass('bg' + Math.ceil(Math.random() * 14)).removeClass('zoomed');

// 全局键盘事件监听器
// $(document).keydown(function(event) {
//     // 检查当前焦点是否在输入框或文本区域
//     var activeElement = document.activeElement;
//     var isInput = activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA';

//     // 如果按下的是L键,我们允许它触发,即使焦点在输入框中
//     if (event.which !== 76 && isInput) {
//         return;
//     }

//     switch(event.which) {
//         // J键 (键码74) - 打开律师计算器
//         case 74:
//             event.preventDefault();
//             var calculatorUrl = $('a.item.loading-trigger[href="/calculator/"]').attr('href');
//             if (calculatorUrl && window.location.pathname !== calculatorUrl) {
//                 window.location.href = calculatorUrl;
//             }
//             break;

//         // Q键 (键码81) - 打开企查查
//         case 81:
//             event.preventDefault();
//             var qichachaUrl = $('a.ui.blue.label[href="https://www.qichacha.com/"]').attr('href');
//             if (qichachaUrl) {
//                 window.open(qichachaUrl, '_blank');
//             }
//             break;

//         // H键 (键码72) - 返回主页
//         case 72:
//             event.preventDefault();
//             var homeUrl = $('a.item[href="/"]').attr('href');
//             if (homeUrl && window.location.pathname !== '/') {
//                 window.location.href = homeUrl;
//             }
//             break;

//         // L键 (键码76) - 聚焦搜索栏
//         case 76:
//             event.preventDefault();
//             $('#search-query').focus();
//             break;
//     }
// });


