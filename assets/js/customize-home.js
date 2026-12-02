/**
 * 快捷键功能列表:
 * J - 打开律师计算器
 * Q - 主页: 打开企查查; 关于本站页面: 打开隐藏链接Q
 * H - 返回主页
 * Z - 打开执行信息公开网
 * V - 打开V2EX
 * S - 主页: 打开少数派; 关于本站页面: 打开隐藏链接S
 * X - 打开小红书
 * B - 转到关于本站页面
 * G - 打开谷歌搜索页面
 * U - 关于本站页面: 打开隐藏链接U
 * E - 关于本站页面: 打开隐藏链接E
 * F - 打开聚法案例
 */

// customize-home.js - 主页定制脚本

// logo旋转效果
$('#logo').hover(function () {
    $(this).addClass('fa-spin text-yellow-inverted');
}, function () {
    $(this).removeClass('fa-spin text-yellow-inverted');
});

// 页面加载进度条
$('#page-loading-progress').progress({
    total: 1,
    onSuccess: function () {
        $('#page-loading-progress').fadeOut(1000, function () {
            $('#page-loading-progress').remove();
        });
    }
});

// 搜索功能初始化
$('#search-services').dropdown();

// 检查 Cookies 对象是否存在
$(document).ready(function() {
    // 检查当前页面是否为主页
    var isHomePage = document.getElementById('search-services') !== null;

    // Cookies 相关代码
    if (isHomePage && typeof Cookies !== 'undefined') {
        // 从cookie中读取上次使用的搜索服务
        if (Cookies.get('byr_navi_previous_search_service_option') == undefined || $('#' + Cookies.get('byr_navi_previous_search_service_option')).length === 0) {
            Cookies.set('byr_navi_previous_search_service_option', $('#search-services').val(), { expires: 365 });
        } else {
            $('#search-services').dropdown('set selected', Cookies.get('byr_navi_previous_search_service_option'));
        }
    }

    // 删除百度搜索建议相关的代码

    // 添加ESC键退出聚焦功能
    $(document).keydown(function(event) {
        if (event.which === 27) { // 27是ESC键的键码
            if ($('#search-query').is(':focus')) {
                $('#search-query').blur();
            }
        }
    });

    // 修改搜索框的回车事件监听
    $('#search-query').on('keydown', function(event) {
        if (event.which === 13) { // 13是回车键的键码
            event.preventDefault();
            performSearch(); // 直接调用 performSearch 函数
            return false; // 阻止事件冒泡
        }
    });

    // 全局键盘事件监听器
    $(document).keydown(function(event) {
        var activeElement = document.activeElement;
        var isInput = activeElement.tagName === 'INPUT' || activeElement.tagName === 'TEXTAREA';

        // 如果焦点在输入框中，不触发快捷键功能
        if (isInput) {
            return;
        }

        // 检查是否在"关于本站"页面
        var isDonatePage = window.location.pathname.includes('/donate/');

        switch(event.which) {
            case 74: // J键 - 打开律师计算器
                event.preventDefault();
                var calculatorUrl = $('a.item.loading-trigger[href$="/calculator/"]').attr('href');
                if (calculatorUrl && !window.location.pathname.endsWith('/calculator/')) {
                    window.location.href = calculatorUrl;
                }
                break;
            case 81: // Q键
                event.preventDefault();
                if (isDonatePage) {
                    // 在"关于本站"页面打开隐藏链接
                    window.open($('#hidden-link-q').attr('href'), '_blank');
                } else if (isHomePage) {
                    // 在主页打开企查查
                    var qichachaUrl = $('a.ui.blue.label[href="https://www.qichacha.com/"]').attr('href');
                    if (qichachaUrl) {
                        window.open(qichachaUrl, '_blank');
                    }
                }
                break;
            case 72: // H键 - 返回主页
                event.preventDefault();
                if (!isHomePage) {
                    window.location.href = document.querySelector('.menu a.loading-trigger').href;
                }
                break;
            case 70: // F键 - 打开聚法案例
                event.preventDefault();
                var jufaanliUrl = 'https://www.jufaanli.com/Home/BaseSearch/tool';
                window.open(jufaanliUrl, '_blank');
                break;

            case 66: // B键 - 转到关于本站（原来的G键功能）
                event.preventDefault();
                var donateUrl = $('a.item.loading-trigger[href$="/donate/"]').attr('href');
                if (donateUrl && !window.location.pathname.endsWith('/donate/')) {
                    window.location.href = donateUrl;
                }
                break;
            case 71: // G键 - 打开谷歌搜索页面
                event.preventDefault();
                var googleUrl = 'https://www.google.com/';// 定义 Google 网站的 URL
                window.open(googleUrl, '_blank');
                break;
            case 90: // Z键 - 打开执行信息公开网
                event.preventDefault();
                var zxgkUrl = $('a.ui.red.label[href="http://zxgk.court.gov.cn/"]').attr('href');
                if (zxgkUrl) {
                    window.open(zxgkUrl, '_blank');
                }
                break;
            case 86: // V键 - 打开V2EX
                event.preventDefault();
                var v2exUrl = $('a.ui.basic.label[href="https://www.v2ex.com/"]').attr('href');
                if (v2exUrl) {
                    window.open(v2exUrl, '_blank');
                }
                break;

            case 83: // S键 - 打开少数派
                if (isDonatePage) {
                    event.preventDefault();
                    window.open($('#hidden-link-s').attr('href'), '_blank');
                }
                break;
            case 88: // X键 - 打开小红书
                event.preventDefault();
                var xiaohongshuUrl = $('a.ui.red.label[href="https://www.xiaohongshu.com/explore"]').attr('href');
                if (xiaohongshuUrl) {
                    window.open(xiaohongshuUrl, '_blank');
                }
                break;
            case 13: // 回车键 - 如果不在输入框中，聚焦到搜索框
                event.preventDefault();
                $('#search-query').focus();
                break;
            case 85: // U键
                if (isDonatePage) {
                    event.preventDefault();
                    window.open($('#hidden-link-u').attr('href'), '_blank');
                }
                break;
            case 69: // E键
                if (isDonatePage) {
                    event.preventDefault();
                    window.open($('#hidden-link-e').attr('href'), '_blank');
                }
                break;
            case 77: // M键
                if (isDonatePage) {
                    event.preventDefault();
                    window.open($('#hidden-link-m').attr('href'), '_blank');
                }
                break;

        }
    });

    // 搜索按钮点击事件
    $('#search-button').click(function () {
        performSearch();
    });

    // 搜索框点击全选
    $('#search-query').click(function () {
        $(this).select();
    });

    // 搜索框输入事件，清除错误状态
    $('#search-query').keyup(function (event) {
        if (event.key && $('#search-query').val()) {
            $('#search-div').removeClass('error');
            $('#search-query').attr('placeholder', '立即搜索');
        }
    });

    // 快捷搜索标签点击事件
    $('.shortcuts .ui.label').click(function () {
        var service = $('#' + $(this).attr('data-search-service-id'));
        $('#search-services').dropdown('set selected', service.val());
        performSearch();
    });
});

// 执行搜索函数
function performSearch() {
    var service = $('#' + $('#search-services').val());
    var query = $('#search-query').val().trim(); // 使用 trim() 去除首尾空格
    if (query) {
        query = encodeURIComponent(query);
        Cookies.set('byr_navi_previous_search_service_option', service.val(), { expires: 365 });
        var searchUrl = service.attr('data-url') + query + service.attr('data-suffix');
        window.open(searchUrl, '_blank');
    } else {
        $('#search-div').addClass('error');
        $('#search-query').attr('placeholder', '请输入搜索内容').focus();
    }
}
