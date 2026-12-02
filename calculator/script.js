"use strict";

// LPR利率表---2024-09-28-分段计算
const lprRates = [
    { date: '2019-08-20', '1-year': 0.0425, '5-year': 0.0485 },
    { date: '2019-09-20', '1-year': 0.0420, '5-year': 0.0485 },
    { date: '2019-10-21', '1-year': 0.0420, '5-year': 0.0485 },
    { date: '2019-11-20', '1-year': 0.0415, '5-year': 0.0480 },
    { date: '2019-12-20', '1-year': 0.0415, '5-year': 0.0480 },
    { date: '2020-01-20', '1-year': 0.0415, '5-year': 0.0480 },
    { date: '2020-02-20', '1-year': 0.0405, '5-year': 0.0475 },
    { date: '2020-03-20', '1-year': 0.0405, '5-year': 0.0475 },
    { date: '2020-04-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2020-05-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2020-06-22', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2020-07-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2020-08-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2020-09-21', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2020-10-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2020-11-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2020-12-21', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-01-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-02-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-03-22', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-04-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-05-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-06-21', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-07-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-08-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-09-22', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-10-20', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-11-22', '1-year': 0.0385, '5-year': 0.0465 },
    { date: '2021-12-20', '1-year': 0.0380, '5-year': 0.0465 },
    { date: '2022-01-20', '1-year': 0.0370, '5-year': 0.0460 },
    { date: '2022-02-21', '1-year': 0.0370, '5-year': 0.0460 },
    { date: '2022-03-21', '1-year': 0.0370, '5-year': 0.0460 },
    { date: '2022-04-20', '1-year': 0.0370, '5-year': 0.0460 },
    { date: '2022-05-20', '1-year': 0.0370, '5-year': 0.0445 },
    { date: '2022-06-20', '1-year': 0.0370, '5-year': 0.0445 },
    { date: '2022-07-20', '1-year': 0.0370, '5-year': 0.0445 },
    { date: '2022-08-22', '1-year': 0.0365, '5-year': 0.0430 },
    { date: '2022-09-20', '1-year': 0.0365, '5-year': 0.0430 },
    { date: '2022-10-20', '1-year': 0.0365, '5-year': 0.0430 },
    { date: '2022-11-20', '1-year': 0.0365, '5-year': 0.0430 },
    { date: '2022-12-20', '1-year': 0.0365, '5-year': 0.0430 },
    { date: '2023-01-20', '1-year': 0.0365, '5-year': 0.0430 },
    { date: '2023-02-20', '1-year': 0.0365, '5-year': 0.0430 },
    { date: '2023-03-20', '1-year': 0.0365, '5-year': 0.0430 },
    { date: '2023-04-20', '1-year': 0.0365, '5-year': 0.0430 },
    { date: '2023-05-22', '1-year': 0.0365, '5-year': 0.0430 },
    { date: '2023-06-20', '1-year': 0.0355, '5-year': 0.0420 },
    { date: '2023-07-20', '1-year': 0.0355, '5-year': 0.0420 },
    { date: '2023-08-21', '1-year': 0.0345, '5-year': 0.0420 },
    { date: '2023-09-20', '1-year': 0.0345, '5-year': 0.0420 },
    { date: '2023-10-20', '1-year': 0.0345, '5-year': 0.0420 },
    { date: '2023-11-20', '1-year': 0.0345, '5-year': 0.0420 },
    { date: '2023-12-20', '1-year': 0.0345, '5-year': 0.0420 },
    { date: '2024-01-22', '1-year': 0.0345, '5-year': 0.0420 },
    { date: '2024-02-20', '1-year': 0.0345, '5-year': 0.0395 },
    { date: '2024-03-20', '1-year': 0.0345, '5-year': 0.0395 },
    { date: '2024-04-22', '1-year': 0.0345, '5-year': 0.0395 },
    { date: '2024-05-20', '1-year': 0.0345, '5-year': 0.0395 },
    { date: '2024-06-20', '1-year': 0.0345, '5-year': 0.0395 },
    { date: '2024-07-22', '1-year': 0.0335, '5-year': 0.0385 },
    { date: '2024-10-21', '1-year': 0.0310, '5-year': 0.0360 },
    { date: '2024-11-20', '1-year': 0.0310, '5-year': 0.0360 },
    { date: '2024-12-20', '1-year': 0.0310, '5-year': 0.0360 },
    { date: '2025-01-20', '1-year': 0.0310, '5-year': 0.0360 },
    { date: '2025-02-20', '1-year': 0.0310, '5-year': 0.0360 },
    { date: '2025-03-20', '1-year': 0.0310, '5-year': 0.0360 },
    { date: '2025-04-21', '1-year': 0.0310, '5-year': 0.0360 },
    { date: '2025-05-20', '1-year': 0.0300, '5-year': 0.0350 }
];

// 金额转换为大写人民币
function convertToChineseCurrency(num) {
    const digits = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
    const units = ['', '拾', '佰', '仟'];
    const bigUnits = ['', '万', '亿', '万亿'];
    let result = '';
    num = (Math.round(num * 100) / 100).toFixed(2);
    const [integerPart, decimalPart] = num.split('.');

    for (let i = 0; i < integerPart.length; i += 4) {
        let part = integerPart.slice(-i - 4, integerPart.length - i);
        let partResult = '';
        for (let j = 0; j < part.length; j++) {
            const digit = parseInt(part[j]);
            if (digit !== 0) {
                if (j > 0 && part[j-1] === '0') {
                    partResult += '零';
                }
                partResult += digits[digit] + units[part.length - 1 - j];
            }
        }
        if (partResult) {
            result = partResult + bigUnits[i / 4] + result;
        }
    }

    result = result.replace(/零+/g, '零').replace(/零+$/g, '').replace(/零(万|亿)/g, '$1') + '元';

    if (decimalPart !== '00') {
        if (decimalPart[0] !== '0') {
            result += digits[parseInt(decimalPart[0])] + '角';
        }
        if (decimalPart[1] !== '0') {
            result += digits[parseInt(decimalPart[1])] + '分';
        }
    } else {
        result += '整';
    }

    return result || '元整';
}

// 计算两个日期之间的天数
function daysBetween(date1, date2, dayCountMethod) {
    const oneDay = 24 * 60 * 60 * 1000;
    const diffDays = Math.round(Math.abs((date2 - date1) / oneDay));
    return dayCountMethod === 'both' ? diffDays + 1 : diffDays;
}

// 计算利息
function calculateInterest() {
    console.log('calculateInterest function called');
    const principal = parseFloat(document.getElementById('principal').value);
    const startDate = new Date(document.getElementById('start-date').value);
    const endDate = new Date(document.getElementById('end-date').value) || new Date();
    const dayCountMethod = document.getElementById('day-count-method').value;
    const yearDay = parseInt(document.getElementById('year-day').value);
    const rateMode = document.getElementById('rate-mode').value;
    const rateMultiplier = parseFloat(document.getElementById('rate-multiplier').value);

    // 添加数值检查
    if (isNaN(principal) || isNaN(yearDay) || isNaN(rateMultiplier)) {
        document.getElementById('result').innerText = "请输入有效的数字";
        return;
    }

    // 添加日期判断
    if (endDate < startDate) {
        document.getElementById('result').innerText = "日期填写错误，截止日期早于开始日期，请重新填写。";
        return;
    }

    const totalDays = daysBetween(startDate, endDate, dayCountMethod);

    let currentDate = new Date(startDate);
    let totalInterest = 0;
    let resultText = '';

    const lprStartDate = new Date('2019-08-20');

    // 处理2019年8月20日之前的部分
    if (startDate < lprStartDate) {
        const preLprEndDate = new Date(Math.min(endDate.getTime(), lprStartDate.getTime() - 24 * 60 * 60 * 1000));
        const preLprDays = daysBetween(startDate, preLprEndDate, dayCountMethod);
        const preLprRate = rateMode === '1-year' ? 0.0435 : 0.049;
        const preLprInterest = (principal * preLprRate * preLprDays * rateMultiplier) / yearDay;

        resultText += `${formatDate(startDate)}至${formatDate(preLprEndDate)} 利率：${(preLprRate * 100).toFixed(2)}%`;
        resultText += `  利息计算公式：${preLprDays}X(${preLprRate.toFixed(4)}X${principal}/${yearDay})X${rateMultiplier}=${preLprInterest.toFixed(2)}元\n`;
        totalInterest += preLprInterest;
        currentDate = new Date(lprStartDate);
    }

    // 处理2019年8月20日及之后的部分
    while (currentDate <= endDate) {
        const currentRate = getRateForDate(currentDate, rateMode);
        let nextRateChangeDate = getNextRateChangeDate(currentDate, rateMode);
        nextRateChangeDate = new Date(Math.min(nextRateChangeDate.getTime(), endDate.getTime() + 24 * 60 * 60 * 1000));

        const periodEndDate = new Date(Math.min(nextRateChangeDate.getTime() - 24 * 60 * 60 * 1000, endDate.getTime()));
        const days = daysBetween(currentDate, periodEndDate, dayCountMethod);
        const interest = (principal * currentRate * days * rateMultiplier) / yearDay;

        resultText += `${formatDate(currentDate)}至${formatDate(periodEndDate)} 利率：${(currentRate * 100).toFixed(2)}%`;
        resultText += `  利息计算公式：${days}X(${currentRate.toFixed(4)}X${principal}/${yearDay})X${rateMultiplier}=${interest.toFixed(2)}元\n`;
        totalInterest += interest;

        if (nextRateChangeDate > endDate) {
            break;
        }
        currentDate = nextRateChangeDate;
    }

    const totalAmount = principal + totalInterest;
    
    let finalResult = `本金：${principal.toFixed(2)}元，利息：${totalInterest.toFixed(2)}元，本息共计：${totalAmount.toFixed(2)}元。\n`;
    finalResult += `按照${rateMode === '1-year' ? '1年期' : '5年期'}LPR利率计算，利息开始日期：${formatDate(startDate)}，截止日期：${formatDate(endDate)}，计息天数：${totalDays}天，一年天数：${yearDay}天，倍率:${rateMultiplier}倍利率。\n`;
    finalResult += `分段利息计算如下：\n${resultText}`;

    const resultElement = document.getElementById('result');
    if (resultElement) {
        resultElement.innerText = finalResult;
    } else {
        console.error('Element with id "result" not found');
    }

    console.log('LPR计算结果:', finalResult);
}

function formatDate(date) {
    return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

// 获取指定期的利率
function getRateForDate(date, rateMode) {
    const rateKey = rateMode === '1-year' ? '1-year' : '5-year';
    
    if (date < new Date('2019-08-20')) {
        return rateMode === '1-year' ? 0.0435 : 0.049;
    }
    
    for (let i = lprRates.length - 1; i >= 0; i--) {
        if (new Date(lprRates[i].date) <= date) {
            return lprRates[i][rateKey];
        }
    }
    return 0;
}

// 获取下一个利率变化日期
function getNextRateChangeDate(date, rateMode) {
    const rateKey = rateMode === '1-year' ? '1-year' : '5-year';
    let currentRate = getRateForDate(date, rateMode);
    
    for (let i = 0; i < lprRates.length; i++) {
        if (new Date(lprRates[i].date) > date && lprRates[i][rateKey] !== currentRate) {
            return new Date(lprRates[i].date);
        }
    }
    return new Date('9999-12-31'); // 如果没有下一个变化日期，返回一个远期日期
}

// 计算违约金及固定利率利息
function calculatePenalty() {
    const principal = parseFloat(document.getElementById('penalty-principal').value);
    const startDate = new Date(document.getElementById('penalty-start-date').value);
    const endDate = new Date(document.getElementById('penalty-end-date').value);
    const dayCountMethod = document.getElementById('penalty-day-count-method').value;
    const days = daysBetween(startDate, endDate, dayCountMethod);
    const calculationType = document.getElementById('penalty-type').value;

    let interest = 0;
    let penaltyAmount = 0;
    let rateDescription = '';
    let formula = '';

    if (calculationType === 'fixed-rate') {
        const fixedRateType = document.getElementById('fixed-rate-type').value;
        const fixedRate = parseFloat(document.getElementById('fixed-rate').value) / 100;

        switch (fixedRateType) {
            case 'year':
                interest = (principal * fixedRate * days) / 365;
                rateDescription = `固定年利率：${(fixedRate * 100).toFixed(2)}%`;
                formula = `${principal.toFixed(2)}元 × ${(fixedRate * 100).toFixed(2)}% × ${days}天 ÷ 365 = ${interest.toFixed(2)}元`;
                break;
            case 'month':
                interest = (principal * fixedRate * days) / 30;
                rateDescription = `固定月利率：${(fixedRate * 100).toFixed(2)}%`;
                formula = `${principal.toFixed(2)}元 × ${(fixedRate * 100).toFixed(2)}% × ${days}天 ÷ 30 = ${interest.toFixed(2)}元`;
                break;
            case 'day':
                interest = principal * fixedRate * days;
                rateDescription = `固定日利率：${(fixedRate * 100).toFixed(2)}%`;
                formula = `${principal.toFixed(2)}元  ${(fixedRate * 100).toFixed(2)}% × ${days}天 = ${interest.toFixed(2)}元`;
                break;
        }
    } else {
        // 获取违约金率类型和数值
        const penaltyRateType = document.getElementById('penalty-rate-type').value;
        let penaltyRate = parseFloat(document.getElementById('penalty-rate').value);
        let rateForFormula = '';
        let calculationRate = 0;

        // 根据违约金率类型进行转换和描述
        switch (penaltyRateType) {
            case 'percent': // 百分比
                calculationRate = penaltyRate / 100;
                rateDescription = `违约金率：${penaltyRate}%`;
                rateForFormula = `${penaltyRate}%`;
                break;
            case 'permille': // 千分比
                calculationRate = penaltyRate / 1000;
                rateDescription = `违约金率：千分之${penaltyRate}`;
                rateForFormula = `千分之${penaltyRate}`;
                break;
            case 'basis-point': // 万分比
                calculationRate = penaltyRate / 10000;
                rateDescription = `违约金率：万分之${penaltyRate}`;
                rateForFormula = `万分之${penaltyRate}`;
                break;
        }

        // 计算违约金金额和公式
        penaltyAmount = principal * calculationRate * days;
        formula = `${principal.toFixed(2)}元 × ${rateForFormula} × ${days}天 = ${penaltyAmount.toFixed(2)}元`;
    }

    const totalAmount = principal + interest + penaltyAmount;

    let result = `本金：${principal.toFixed(2)}元\n`;
    result += `${rateDescription}\n`;
    result += `计息天数：${days}天\n`;
    if (calculationType === 'fixed-rate') {
        result += `利息：${interest.toFixed(2)}元\n`;
    } else {
        result += `违约金：${penaltyAmount.toFixed(2)}元\n`;
    }
    result += `计算公式：${formula}\n`;
    result += `总计应还：${totalAmount.toFixed(2)}元`;

    document.getElementById('penalty-result').innerText = result;
    console.log('违约金计算结果:', result);
}

// 添加同期同类贷款利率表
const benchmarkRates = [
  { date: '2006-08-19', '6m': 0.0558, '1y': 0.0612, '3y': 0.0630, '5y': 0.0648, '5y+': 0.0684 },
  { date: '2007-03-18', '6m': 0.0567, '1y': 0.0639, '3y': 0.0657, '5y': 0.0675, '5y+': 0.0711 },
  { date: '2007-05-19', '6m': 0.0585, '1y': 0.0657, '3y': 0.0675, '5y': 0.0693, '5y+': 0.0720 },
  { date: '2007-07-21', '6m': 0.0603, '1y': 0.0684, '3y': 0.0702, '5y': 0.0720, '5y+': 0.0738 },
  { date: '2007-08-22', '6m': 0.0621, '1y': 0.0702, '3y': 0.0720, '5y': 0.0738, '5y+': 0.0756 },
  { date: '2007-09-15', '6m': 0.0648, '1y': 0.0729, '3y': 0.0747, '5y': 0.0765, '5y+': 0.0783 },
  { date: '2007-12-21', '6m': 0.0657, '1y': 0.0747, '3y': 0.0756, '5y': 0.0774, '5y+': 0.0783 },
  { date: '2008-09-16', '6m': 0.0621, '1y': 0.0720, '3y': 0.0729, '5y': 0.0756, '5y+': 0.0774 },
  { date: '2008-10-09', '6m': 0.0612, '1y': 0.0693, '3y': 0.0702, '5y': 0.0729, '5y+': 0.0747 },
  { date: '2008-10-30', '6m': 0.0603, '1y': 0.0666, '3y': 0.0675, '5y': 0.0702, '5y+': 0.0720 },
  { date: '2008-11-27', '6m': 0.0504, '1y': 0.0558, '3y': 0.0567, '5y': 0.0594, '5y+': 0.0612 },
  { date: '2008-12-23', '6m': 0.0486, '1y': 0.0531, '3y': 0.0540, '5y': 0.0576, '5y+': 0.0594 },
  { date: '2010-10-20', '6m': 0.0510, '1y': 0.0556, '3y': 0.0560, '5y': 0.0596, '5y+': 0.0614 },
  { date: '2010-12-26', '6m': 0.0535, '1y': 0.0581, '3y': 0.0585, '5y': 0.0622, '5y+': 0.0640 },
  { date: '2011-02-09', '6m': 0.0560, '1y': 0.0606, '3y': 0.0610, '5y': 0.0645, '5y+': 0.0660 },
  { date: '2011-04-06', '6m': 0.0585, '1y': 0.0631, '3y': 0.0640, '5y': 0.0665, '5y+': 0.0680 },
  { date: '2011-07-07', '6m': 0.0610, '1y': 0.0656, '3y': 0.0665, '5y': 0.0690, '5y+': 0.0705 },
  { date: '2012-06-08', '6m': 0.0585, '1y': 0.0631, '3y': 0.0640, '5y': 0.0665, '5y+': 0.0680 },
  { date: '2012-07-06', '6m': 0.0560, '1y': 0.0600, '3y': 0.0615, '5y': 0.0640, '5y+': 0.0655 },
  { date: '2014-11-22', '6m': 0.0560, '1y': 0.0560, '3y': 0.0600, '5y': 0.0600, '5y+': 0.0615 },
  { date: '2015-03-01', '6m': 0.0535, '1y': 0.0535, '3y': 0.0575, '5y': 0.0575, '5y+': 0.0590 },
  { date: '2015-05-11', '6m': 0.0510, '1y': 0.0510, '3y': 0.0550, '5y': 0.0550, '5y+': 0.0565 },
  { date: '2015-06-28', '6m': 0.0485, '1y': 0.0485, '3y': 0.0525, '5y': 0.0525, '5y+': 0.0540 },
  { date: '2015-08-26', '6m': 0.0460, '1y': 0.0460, '3y': 0.0500, '5y': 0.0500, '5y+': 0.0515 },
  { date: '2015-10-24', '6m': 0.0435, '1y': 0.0435, '3y': 0.0475, '5y': 0.0475, '5y+': 0.0490 }
];

// 获取同期同类贷款利率
function getBenchmarkRateForDate(date, rateMode) {
  if (date < new Date('2006-08-19')) {
    // 返回2006年8月19日之前的默认利率
    return benchmarkRates[0][rateMode];
  }
  
  for (let i = benchmarkRates.length - 1; i >= 0; i--) {
    if (new Date(benchmarkRates[i].date) <= date) {
      return benchmarkRates[i][rateMode];
    }
  }
  return 0;
}

// 获取下一个同期同类贷款利率变化日期
function getNextBenchmarkRateChangeDate(date, rateMode) {
  let currentRate = getBenchmarkRateForDate(date, rateMode);
  
  for (let i = 0; i < benchmarkRates.length; i++) {
    if (new Date(benchmarkRates[i].date) > date && benchmarkRates[i][rateMode] !== currentRate) {
      return new Date(benchmarkRates[i].date);
    }
  }
  return new Date('9999-12-31'); // 如果没有下一个变化日期，返回一个远期日期
}

// 自动判断适用的LPR利率
function getApplicableLPRRate(date, loanTerm) {
    if (loanTerm <= 5 * 365) {
        return getRateForDate(date, '1-year');
    } else {
        return getRateForDate(date, '5-year');
    }
}

// 自动判断适用的同期同类贷款利率
function getApplicableBenchmarkRate(date, loanTerm) {
    if (loanTerm <= 6 * 30) {
        return getBenchmarkRateForDate(date, '6m');
    } else if (loanTerm <= 365) {
        return getBenchmarkRateForDate(date, '1y');
    } else if (loanTerm <= 3 * 365) {
        return getBenchmarkRateForDate(date, '3y');
    } else if (loanTerm <= 5 * 365) {
        return getBenchmarkRateForDate(date, '5y');
    } else {
        return getBenchmarkRateForDate(date, '5y+');
    }
}

// 计算混合利率利息
function calculateMixedInterest() {
    const principal = parseFloat(document.getElementById('mixed-principal').value);
    const startDate = new Date(document.getElementById('mixed-start-date').value);
    const endDate = new Date(document.getElementById('mixed-end-date').value);
    const dayCountMethod = document.getElementById('mixed-day-count-method').value;
    const yearDay = parseInt(document.getElementById('mixed-year-day').value);
    const rateMultiplier = parseFloat(document.getElementById('mixed-rate-multiplier').value);

    if (endDate < startDate) {
        document.getElementById('mixed-result').innerText = "日期填写错误，截止日期早于开始日期，请重新填写。";
        return;
    }

    const totalDays = daysBetween(startDate, endDate, dayCountMethod);
    const lprStartDate = new Date('2019-08-20');

    let currentDate = new Date(startDate);
    let totalInterest = 0;
    let resultText = '';

    // 获取贷款期限
    const loanTerm = daysBetween(startDate, endDate);
    let rateMode;
    if (loanTerm <= 6 * 30) rateMode = '6m';
    else if (loanTerm <= 365) rateMode = '1y';
    else if (loanTerm <= 3 * 365) rateMode = '3y';
    else if (loanTerm <= 5 * 365) rateMode = '5y';
    else rateMode = '5y+';

    // 处理2019年8月20日之前的部分
    while (currentDate < lprStartDate && currentDate <= endDate) {
        const benchmarkRate = getBenchmarkRateForDate(currentDate, rateMode);
        let nextRateChangeDate = getNextBenchmarkRateChangeDate(currentDate, rateMode);
        nextRateChangeDate = new Date(Math.min(nextRateChangeDate.getTime(), lprStartDate.getTime(), endDate.getTime() + 24 * 60 * 60 * 1000));

        const periodEndDate = new Date(Math.min(nextRateChangeDate.getTime() - 24 * 60 * 60 * 1000, endDate.getTime()));
        const days = daysBetween(currentDate, periodEndDate, dayCountMethod);
        const interest = (principal * benchmarkRate * days * rateMultiplier) / yearDay;

        resultText += `${formatDate(currentDate)}至${formatDate(periodEndDate)} (同期同类贷款利率)\n`;
        resultText += `利率：${(benchmarkRate * 100).toFixed(2)}%, 利息计算公式：${days}X(${benchmarkRate.toFixed(4)}X${principal}/${yearDay})X${rateMultiplier}=${interest.toFixed(2)}元\n\n`;
        totalInterest += interest;

        if (nextRateChangeDate > endDate) {
            break;
        }
        currentDate = nextRateChangeDate;
    }

    // 处理2019年8月20日及之后的部分
    if (currentDate < endDate && currentDate >= lprStartDate) {
        while (currentDate <= endDate) {
            const lprRate = getApplicableLPRRate(currentDate, loanTerm);
            let nextRateChangeDate = getNextRateChangeDate(currentDate, lprRate === getRateForDate(currentDate, '1-year') ? '1-year' : '5-year');
            nextRateChangeDate = new Date(Math.min(nextRateChangeDate.getTime(), endDate.getTime() + 24 * 60 * 60 * 1000));

            const periodEndDate = new Date(Math.min(nextRateChangeDate.getTime() - 24 * 60 * 60 * 1000, endDate.getTime()));
            const days = daysBetween(currentDate, periodEndDate, dayCountMethod);
            const interest = (principal * lprRate * days * rateMultiplier) / yearDay;

            resultText += `${formatDate(currentDate)}至${formatDate(periodEndDate)} (LPR利率)\n`;
            resultText += `利率：${(lprRate * 100).toFixed(2)}%, 利息计算公式：${days}X(${lprRate.toFixed(4)}X${principal}/${yearDay})X${rateMultiplier}=${interest.toFixed(2)}元\n\n`;
            totalInterest += interest;

            if (nextRateChangeDate > endDate) {
                break;
            }
            currentDate = nextRateChangeDate;
        }
    }

    const totalAmount = principal + totalInterest;

    let finalResult = `本金：${principal.toFixed(2)}元\n`;
    finalResult += `计息天数：${totalDays}天，一年天数：${yearDay}天，倍率:${rateMultiplier}倍利率\n`;
    finalResult += `贷款期限：${getRateModeDescription(rateMode)}\n\n`;
    finalResult += `总利息：${totalInterest.toFixed(2)}元，本息共计：${totalAmount.toFixed(2)}元\n\n`;
    finalResult += `分段利息计算如下：\n${resultText}`;

    const resultElement = document.getElementById('mixed-result');
    if (resultElement) {
        resultElement.innerText = finalResult;
    } else {
        console.error('Element with id "mixed-result" not found');
    }

    console.log('混合利率计算结果:', finalResult);
}

// 添加 getRateModeDescription 函数
function getRateModeDescription(rateMode) {
    switch (rateMode) {
        case '6m': return '六个月以内（含六个月）';
        case '1y': return '六个月至一年（含一年）';
        case '3y': return '一至三年（含三年）';
        case '5y': return '三至五年（含五年）';
        case '5y+': return '五年以上';
        default: return '';
    }
}

// 计算同期同类贷款利息
function calculateBenchmarkInterest() {
    const principal = parseFloat(document.getElementById('benchmark-principal').value);
    const startDate = new Date(document.getElementById('benchmark-start-date').value);
    const endDate = new Date(document.getElementById('benchmark-end-date').value);
    const dayCountMethod = document.getElementById('benchmark-day-count-method').value;
    const yearDay = parseInt(document.getElementById('benchmark-year-day').value);
    const rateMode = document.getElementById('benchmark-rate-mode').value;
    const rateMultiplier = parseFloat(document.getElementById('benchmark-rate-multiplier').value);

    if (endDate < startDate) {
        document.getElementById('benchmark-result').innerText = "日期填写错误，截止日期早于开始日期，请重新填写。";
        return;
    }

    const totalDays = daysBetween(startDate, endDate, dayCountMethod);
    let currentDate = new Date(startDate);
    let totalInterest = 0;
    let resultText = '';

    while (currentDate <= endDate) {
        const benchmarkRate = getBenchmarkRateForDate(currentDate, rateMode);
        let nextRateChangeDate = getNextBenchmarkRateChangeDate(currentDate, rateMode);
        nextRateChangeDate = new Date(Math.min(nextRateChangeDate.getTime(), endDate.getTime() + 24 * 60 * 60 * 1000));

        const periodEndDate = new Date(Math.min(nextRateChangeDate.getTime() - 24 * 60 * 60 * 1000, endDate.getTime()));
        const days = daysBetween(currentDate, periodEndDate, dayCountMethod);
        const interest = (principal * benchmarkRate * days * rateMultiplier) / yearDay;

        resultText += `${formatDate(currentDate)}至${formatDate(periodEndDate)} 利率：${(benchmarkRate * 100).toFixed(2)}%\n`;
        resultText += `利息计算公式：${days}X(${benchmarkRate.toFixed(4)}X${principal}/${yearDay})X${rateMultiplier}=${interest.toFixed(2)}元\n\n`;
        totalInterest += interest;

        if (nextRateChangeDate > endDate) {
            break;
        }
        currentDate = nextRateChangeDate;
    }

    const totalAmount = principal + totalInterest;

    let finalResult = `本金：${principal.toFixed(2)}元\n`;
    finalResult += `计息天数：${totalDays}天，一年天数：${yearDay}天，倍率:${rateMultiplier}倍利率`;
    finalResult += ` 利息标准：${getRateModeDescription(rateMode)}\n\n`;
    finalResult += `总利息：${totalInterest.toFixed(2)}元，本息共计：${totalAmount.toFixed(2)}元\n\n`;
    finalResult += `分段利息计算如下：\n${resultText}`;

    const resultElement = document.getElementById('benchmark-result');
    if (resultElement) {
        resultElement.innerText = finalResult;
    } else {
        console.error('Element with id "benchmark-result" not found');
    }
}

// 获取指定日期的同期同类贷款利率
function getBenchmarkRateForDate(date, rateMode) {
    for (let i = benchmarkRates.length - 1; i >= 0; i--) {
        if (new Date(benchmarkRates[i].date) <= date) {
            return benchmarkRates[i][rateMode];
        }
    }
    return 0; // 如果没有找到匹配的利率，返回0
}

// 获取下一个同期同类贷款利率变化日期
function getNextBenchmarkRateChangeDate(date, rateMode) {
    let currentRate = getBenchmarkRateForDate(date, rateMode);
    
    for (let i = 0; i < benchmarkRates.length; i++) {
        if (new Date(benchmarkRates[i].date) > date && benchmarkRates[i][rateMode] !== currentRate) {
            return new Date(benchmarkRates[i].date);
        }
    }
    return new Date('9999-12-31'); // 如果没有下一个变化日期，返回一个远期日期
}

// 获取利率模式描述
function getRateModeDescription(rateMode) {
    switch (rateMode) {
        case '6m': return '六个月以内（含六个月）';
        case '1y': return '六个月至一年（含一年）';
        case '3y': return '一至三年（含三年）';
        case '5y': return '三至五年（含五年）';
        case '5y+': return '五年以上';
        default: return '';
    }
}

// 在文档加载完成后添加事件监听器
document.addEventListener('DOMContentLoaded', function() {
    const benchmarkForm = document.getElementById('benchmark-form');
    if (benchmarkForm) {
        benchmarkForm.addEventListener('submit', function(event) {
            event.preventDefault();
            calculateBenchmarkInterest();
        });
    }
});

// 在文件底部添加这段代码
document.addEventListener('DOMContentLoaded', function() {
    // 默认显示 LPR 利息计算器
    document.getElementById('interest-calculator').style.display = 'block';
    document.getElementById('lpr-calculator').style.display = 'block';
    
    // 添加选择器的事件监听器
    document.getElementById('interest-selector').addEventListener('click', function() {
        showCalculator('interest-calculator');
        showSubCalculator('lpr-calculator');
    });
    
    document.getElementById('time-selector').addEventListener('click', function() {
        showCalculator('time-calculator');
        showSubCalculator('workday-calculator');
    });
    
    document.getElementById('fee-selector').addEventListener('click', function() {
        showCalculator('fee-calculator');
        showSubCalculator('litigation-fee-calculator');
    });
    
    const interestForm = document.getElementById('interest-form');
    if (interestForm) {
        interestForm.addEventListener('submit', function(event) {
            event.preventDefault();
            calculateInterest();
        });
    }

    const calculateButton = document.querySelector('#interest-form button[type="submit"]');
    if (calculateButton) {
        calculateButton.addEventListener('click', function(event) {
            event.preventDefault();
            calculateInterest();
        });
    }

    const mixedForm = document.getElementById('mixed-form');
    if (mixedForm) {
        mixedForm.addEventListener('submit', function(event) {
            event.preventDefault();
            calculateMixedInterest();
        });
    }

    const mixedCalculateButton = document.querySelector('#mixed-form button[type="submit"]');
    if (mixedCalculateButton) {
        mixedCalculateButton.addEventListener('click', function(event) {
            event.preventDefault();
            calculateMixedInterest();
        });
    }
});

function showCalculator(calculatorId) {
    // 隐藏所有计算器
    document.querySelectorAll('.calculator-section').forEach(function(calculator) {
        calculator.style.display = 'none';
    });
    
    // 显示选中的计算器
    document.getElementById(calculatorId).style.display = 'block';
    
    // 更新选择器的活动状态
    document.querySelectorAll('.calculator-selector button').forEach(function(button) {
        button.classList.remove('active');
    });
    document.querySelector(`[id$="-selector"][id^="${calculatorId.split('-')[0]}"]`).classList.add('active');
}

function showSubCalculator(subCalculatorId) {
    // 隐藏所有子计算器
    document.querySelectorAll('.sub-calculator').forEach(function(subCalculator) {
        subCalculator.style.display = 'none';
    });
    
    // 显示选中的子计算器
    document.getElementById(subCalculatorId).style.display = 'block';
    
    // 更新子选择器的活动状态
    document.querySelectorAll('.sub-calculator-selector button').forEach(function(button) {
        button.classList.remove('active');
    });
    document.querySelector(`[id$="-selector"][id^="${subCalculatorId.split('-')[0]}"]`).classList.add('active');
}

// 添加这行来测试脚本是否正确加载
console.log('Script loaded successfully');

// 将数字转换为大写金额
function convertToChinese(num) {
    if (isNaN(num)) return "无效金额";
    const fraction = ['角', '分'];
    const digit = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
    const unit = [
        ['元', '万', '亿'],
        ['', '拾', '佰', '仟']
    ];
    let head = num < 0 ? '欠' : '';
    num = Math.abs(num);
    let s = '';
    for (let i = 0; i < fraction.length; i++) {
        s += (digit[Math.floor(num * 10 * Math.pow(10, i)) % 10] + fraction[i]).replace(/零./, '');
    }
    s = s || '整';
    num = Math.floor(num);
    for (let i = 0; i < unit[0].length && num > 0; i++) {
        let p = '';
        for (let j = 0; j < unit[1].length && num > 0; j++) {
            p = digit[num % 10] + unit[1][j] + p;
            num = Math.floor(num / 10);
        }
        s = p.replace(/(零.)*零$/, '').replace(/^$/, '零') + unit[0][i] + s;
    }
    return head + s.replace(/(零.)*零元/, '元').replace(/(零.)+/g, '零').replace(/^整$/, '零元整');
}

// 更新大写金额显示
function updateChineseAmount(inputId, spanId) {
    const input = document.getElementById(inputId);
    const span = document.getElementById(spanId);
    input.addEventListener('input', function() {
        const amount = parseFloat(this.value);
        span.textContent = convertToChinese(amount);
    });
}

// 在文档加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 为每个金额输入框添加事件监听器
    updateChineseAmount('principal', 'principal-uppercase');
    updateChineseAmount('benchmark-principal', 'benchmark-principal-uppercase');
    updateChineseAmount('penalty-principal', 'penalty-principal-uppercase');
    updateChineseAmount('mixed-principal', 'mixed-principal-uppercase');
    updateChineseAmount('caseAmount', 'caseAmount-uppercase');
    updateChineseAmount('amount', 'amount-uppercase');
    
    // ... 其他现有的 DOMContentLoaded 代码 ...
});

document.addEventListener('DOMContentLoaded', function() {
    const interestForm = document.getElementById('interest-form');
    if (interestForm) {
        interestForm.addEventListener('submit', function(event) {
            event.preventDefault();
            calculateInterest();
        });
    }

    const calculateButton = document.querySelector('#interest-form button[type="submit"]');
    if (calculateButton) {
        calculateButton.addEventListener('click', function(event) {
            event.preventDefault();
            calculateInterest();
        });
    }

    // 主计算器选择器
    const calculatorSelectors = document.querySelectorAll('.calculator-selector button');
    const calculatorSections = document.querySelectorAll('.calculator-section');

    calculatorSelectors.forEach(selector => {
        selector.addEventListener('click', function() {
            const targetId = this.id.replace('-selector', '-calculator');
            calculatorSections.forEach(section => {
                section.style.display = section.id === targetId ? 'block' : 'none';
            });
            calculatorSelectors.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 子计算器选择器
    const subCalculatorSelectors = document.querySelectorAll('.sub-calculator-selector button');
    const subCalculators = document.querySelectorAll('.sub-calculator');

    subCalculatorSelectors.forEach(selector => {
        selector.addEventListener('click', function() {
            const targetId = this.id.replace('-selector', '-calculator');
            subCalculators.forEach(calc => {
                calc.style.display = calc.id === targetId ? 'block' : 'none';
            });
            subCalculatorSelectors.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 各种计算器的表单提交事件
    document.getElementById('penalty-form').addEventListener('submit', function(event) {
        event.preventDefault();
        calculatePenalty();
    });

    document.getElementById('penalty-type').addEventListener('change', function() {
        const fixedRateOptions = document.getElementById('fixed-rate-options');
        const penaltyOptions = document.getElementById('penalty-options');
        if (this.value === 'fixed-rate') {
            fixedRateOptions.style.display = 'block';
            penaltyOptions.style.display = 'none';
        } else {
            fixedRateOptions.style.display = 'none';
            penaltyOptions.style.display = 'block';
        }
    });

    document.getElementById('benchmark-form')?.addEventListener('submit', function(event) {
        event.preventDefault();
        calculateBenchmarkInterest();
    });

    document.getElementById('mixed-form')?.addEventListener('submit', function(event) {
        event.preventDefault();
        calculateMixedInterest();
    });

    // 其他计算器的事件监听器
    document.getElementById('calculateDaysBtn')?.addEventListener('click', calculateDays);
    document.getElementById('calculateHoursBtn')?.addEventListener('click', calculate);
    document.getElementById('calculateDifferenceBtn')?.addEventListener('click', calculateDifference);
    document.getElementById('calculateAgeBtn')?.addEventListener('click', calculateAge);
    document.getElementById('feeCalculatorForm')?.addEventListener('submit', function(event) {
        event.preventDefault();
        calculateFees();
    });

    // 初始化显示第一个计算器
    if (calculatorSections.length > 0) {
        calculatorSections[0].style.display = 'block';
    }
    if (calculatorSelectors.length > 0) {
        calculatorSelectors[0].classList.add('active');
    }
});

// 添加这行来测试脚本是否正确加载
console.log('Script loaded successfully');

// 计算同期同类贷款利息
function calculateBenchmarkInterest() {
    const principal = parseFloat(document.getElementById('benchmark-principal').value);
    const startDate = new Date(document.getElementById('benchmark-start-date').value);
    const endDate = new Date(document.getElementById('benchmark-end-date').value);
    const dayCountMethod = document.getElementById('benchmark-day-count-method').value;
    const yearDay = parseInt(document.getElementById('benchmark-year-day').value);
    const rateMode = document.getElementById('benchmark-rate-mode').value;
    const rateMultiplier = parseFloat(document.getElementById('benchmark-rate-multiplier').value);

    if (endDate < startDate) {
        document.getElementById('benchmark-result').innerText = "日期填写错误，截止日期早于开始日期，请重新填写。";
        return;
    }

    const totalDays = daysBetween(startDate, endDate, dayCountMethod);
    let currentDate = new Date(startDate);
    let totalInterest = 0;
    let resultText = '';

    while (currentDate <= endDate) {
        const benchmarkRate = getBenchmarkRateForDate(currentDate, rateMode);
        let nextRateChangeDate = getNextBenchmarkRateChangeDate(currentDate, rateMode);
        nextRateChangeDate = new Date(Math.min(nextRateChangeDate.getTime(), endDate.getTime() + 24 * 60 * 60 * 1000));

        const periodEndDate = new Date(Math.min(nextRateChangeDate.getTime() - 24 * 60 * 60 * 1000, endDate.getTime()));
        const days = daysBetween(currentDate, periodEndDate, dayCountMethod);
        const interest = (principal * benchmarkRate * days * rateMultiplier) / yearDay;

        resultText += `${formatDate(currentDate)}至${formatDate(periodEndDate)} 利率：${(benchmarkRate * 100).toFixed(2)}%\n`;
        resultText += `利息计算公式：${days}X(${benchmarkRate.toFixed(4)}X${principal}/${yearDay})X${rateMultiplier}=${interest.toFixed(2)}元\n\n`;
        totalInterest += interest;

        if (nextRateChangeDate > endDate) {
            break;
        }
        currentDate = nextRateChangeDate;
    }

    const totalAmount = principal + totalInterest;

    let finalResult = `本金：${principal.toFixed(2)}元\n`;
    finalResult += `计息天数：${totalDays}天，一年天数：${yearDay}天，倍率:${rateMultiplier}倍利率`;
    finalResult += ` 利息标准：${getRateModeDescription(rateMode)}\n\n`;
    finalResult += `总利息：${totalInterest.toFixed(2)}元，本息共计：${totalAmount.toFixed(2)}元\n\n`;
    finalResult += `分段利息计算如下：\n${resultText}`;

    const resultElement = document.getElementById('benchmark-result');
    if (resultElement) {
        resultElement.innerText = finalResult;
    } else {
        console.error('Element with id "benchmark-result" not found');
    }
}

// 获取指定日期的同期同类贷款利率
function getBenchmarkRateForDate(date, rateMode) {
    for (let i = benchmarkRates.length - 1; i >= 0; i--) {
        if (new Date(benchmarkRates[i].date) <= date) {
            return benchmarkRates[i][rateMode];
        }
    }
    return 0; // 如果没有找到匹配的利率，返回0
}

// 获取下一个同期同类贷款利率变化日期
function getNextBenchmarkRateChangeDate(date, rateMode) {
    let currentRate = getBenchmarkRateForDate(date, rateMode);
    
    for (let i = 0; i < benchmarkRates.length; i++) {
        if (new Date(benchmarkRates[i].date) > date && benchmarkRates[i][rateMode] !== currentRate) {
            return new Date(benchmarkRates[i].date);
        }
    }
    return new Date('9999-12-31'); // 如果没有下一个变化日期，返回一个远期日期
}

// 获取利率模式描述
function getRateModeDescription(rateMode) {
    switch (rateMode) {
        case '6m': return '六个月以内（含六个月）';
        case '1y': return '六个月至一年（含一年）';
        case '3y': return '一至三年（含三年）';
        case '5y': return '三至五年（含五年）';
        case '5y+': return '五年以上';
        default: return '';
    }
}

// 在文档加载完成后添加事件监听器
document.addEventListener('DOMContentLoaded', function() {
    const benchmarkForm = document.getElementById('benchmark-form');
    if (benchmarkForm) {
        benchmarkForm.addEventListener('submit', function(event) {
            event.preventDefault();
            calculateBenchmarkInterest();
        });
    }
});

window.onerror = function(message, source, lineno, colno, error) {
    console.error('An error occurred:', message, 'at', source, 'line', lineno);
    return true;
};

// 天数计算器
function calculateDays() {
    const year = parseInt(document.getElementById('year').value);
    let days;

    // 判断是否为闰年
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        days = 366; // 闰年
    } else {
        days = 365; // 平年
    }

    document.getElementById('daysResult').innerText = '这一年一共 ' + days + ' 天';
}


// 小时计算器
function calculate() {
  const inputHours = parseInt(document.getElementById('hoursCalc').value);
  if (isNaN(inputHours)) return;

  const days = Math.floor(inputHours / 24);
  const hours = inputHours % 24;

  const years = Math.floor(days / 365);
  const months = Math.floor((days % 365) / 30);
  const remainingDays = days % 30;

  document.getElementById('hourCalcResult1').innerText = `${days}天${hours}小时`;
  document.getElementById('hourCalcResult2').innerText = `${years}年${months}月${remainingDays}天${hours}小时`;
}

// 工作日计算器
function calculateWorkday() {
    const inputDate = document.getElementById("inputDateWork").value; // Updated ID
    const workdaysToAdd = parseInt(document.getElementById("workdays").value, 10);
    const direction = document.getElementById("direction").value; // 获取方向
    const { findWorkday } = chineseDays;

    if (!inputDate || isNaN(workdaysToAdd) || workdaysToAdd <= 0) {
        alert("请输入有效的日期和工作日天数！");
        return;
    }

    let futureWorkday;
    if (direction === "forward") {
        futureWorkday = findWorkday(workdaysToAdd, inputDate);
    } else if (direction === "backward") {
        futureWorkday = findWorkday(-workdaysToAdd, inputDate);
    }

    const formattedFutureWorkday = new Date(futureWorkday).toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // 获取星期几信息
    const daysOfWeek = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];
    const dayOfWeek = daysOfWeek[new Date(futureWorkday).getDay()];

    let holidayInfo = '';
    // 如果是周末，则认为是节假日调休日
    if (new Date(futureWorkday).getDay() === 0 || new Date(futureWorkday).getDay() === 6) {
        holidayInfo = '<br>（此日为节假日调休日）';
    }

    const formattedInputDate = new Date(inputDate).toLocaleDateString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    document.getElementById("workdayResult").innerHTML = `说明：此结果不包含 ${formattedInputDate} 当日。<br>从 ${formattedInputDate} 开始的第 ${workdaysToAdd} 个工作日是 <span class="result-date">${formattedFutureWorkday} ${dayOfWeek}</span> ${holidayInfo}`;
}

window.onload = function() {
    // 设置默认日期
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    document.getElementById("inputDateWork").value = `${yyyy}-${mm}-${dd}`; // Updated ID
};


// 工作日判断器
// 星期数组，用于将数字转换为中文星期
const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

function checkWorkdayAndWeekday() {
    const dateInput = document.getElementById('dateInputWorkday'); // Updated ID
    const resultElement = document.getElementById('workdayCheckResult'); // Updated ID
    const selectedDate = new Date(dateInput.value);

    // 使用 chinese-days 判断是否是工作日
    const isWorkday = chineseDays.isWorkday(selectedDate);

    // 获取星期几
    const dayOfWeek = weekdays[selectedDate.getDay()];
    const dayOfWeekIndex = selectedDate.getDay();  // 0 (星期日) 到 6 (星期六)

    let message;
    if (isWorkday) {
        if (dayOfWeekIndex >= 1 && dayOfWeekIndex <= 5) {  // 周一到周五
            message = `所选日期 ${selectedDate.toLocaleDateString()} 是 ${dayOfWeek}，并且是【【工作日】】。`;
        } else {  // 周六或周日
            message = `所选日期 ${selectedDate.toLocaleDateString()} 是 ${dayOfWeek}，虽然是周末但因为节假日调休是【【工作日】】。`;
        }
    } else {
        if (dayOfWeekIndex >= 1 && dayOfWeekIndex <= 5) {  // 周一到周五
            message = `所选日期 ${selectedDate.toLocaleDateString()} 是 ${dayOfWeek}，虽然是工作日但因为节假日放假【【不是】】工作日。`;
        } else {  // 周六或周日
            message = `所选日期 ${selectedDate.toLocaleDateString()} 是 ${dayOfWeek}，【【不是】】工作日。`;
        }
    }

    // 将消息插入到页面中
    resultElement.innerHTML = message;  // 使用 innerHTML 而不是 textContent 来支持 <br> 标签
}


// 日期推算器
function calculateDate() {
    const inputDate = new Date(document.getElementById('inputDateCalc').value); // Updated ID
    const days = parseInt(document.getElementById('daysCalc').value); // Updated ID
    const option = document.getElementById('option').value;

    let resultDate;
    if (option === '之前') {
        resultDate = new Date(inputDate.getTime() - days * 24 * 60 * 60 * 1000); // Corrected logic for "之前"
    } else {
        resultDate = new Date(inputDate.getTime() + days * 24 * 60 * 60 * 1000); // Corrected logic for "之后"
    }

    const weekDays = ["星期��", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
    const weekDay = weekDays[resultDate.getDay()];

    document.getElementById('dateCalcResult').innerHTML = '输出日期: ' + resultDate.toISOString().split('T')[0] + ' (' + weekDay + ')'; // Updated ID
}


// 年龄计算器

function calculateAgeFromBirthday() {
    const birthday = new Date(document.getElementById('birthday').value);
    const today = new Date();
    
    // 计算年龄
    let age = today.getFullYear() - birthday.getFullYear();
    const monthDiff = today.getMonth() - birthday.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthday.getDate())) {
        age--;
    }

    // 判断今年的生日是否已经过去
    const thisYearBirthday = new Date(today.getFullYear(), birthday.getMonth(), birthday.getDate());
    let birthdayPassed;
    if (today >= thisYearBirthday) {
        birthdayPassed = '今年的生日已过';
    } else {
        birthdayPassed = '今年的生日还未过';
    }

    // 显示结果
    document.getElementById('ageFromBirthdayResult').innerText = `今年 ${age} 岁，${birthdayPassed}`;
}

function calculateBirthYear() {
    const age = parseInt(document.getElementById('age').value);
    const today = new Date();
    const birthYear = today.getFullYear() - age;
    document.getElementById('birthYearResult').innerText = '出生年份: ' + birthYear;
}

function calculateAgeFromBirthYear() {
    const birthYear = parseInt(document.getElementById('birthYear').value);
    const today = new Date();
    const age = today.getFullYear() - birthYear;
    document.getElementById('ageFromBirthYearResult').innerText = '今年 ' + age + ' 岁';
}


// 天数差计算器
function calculateDifference() {
    const startDate = new Date(document.getElementById('startDate').value);
    const endDate = new Date(document.getElementById('endDate').value);

    // 计算总天数差
    const totalDays = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24));

    // 计算年、月、日差
    const years = endDate.getFullYear() - startDate.getFullYear();
    const months = endDate.getMonth() - startDate.getMonth();
    const days = endDate.getDate() - startDate.getDate();

    let totalMonths = years * 12 + months;
    if (days < 0) {
        totalMonths--;
        const lastMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 0);
        days += lastMonth.getDate();
    }

    // 计算最终结
    const resultDays = `相差 ${totalDays} 天`;
    const resultMonths = `相差 ${totalMonths} 个月零 ${days} 天`;
    const resultYears = `相差 ${years} 年 ${months + (days < 0 ? -1 : 0)} 个月零 ${days < 0 ? lastMonth.getDate() + days : days} 天`;

    // 显示结果
    document.getElementById('resultDays').innerText = resultDays;
    document.getElementById('resultMonths').innerText = resultMonths;
    document.getElementById('resultYears').innerText = resultYears;
}

  //仲裁费计算器
  document.addEventListener('DOMContentLoaded', function() {
    // 添加事件监听器
    document.getElementById('amount').addEventListener('input', calculateArbitrationFees);
    document.getElementById('caseType').addEventListener('change', calculateArbitrationFees);
    document.getElementById('refundType').addEventListener('change', calculateArbitrationFees);

    // 初始计算
    calculateArbitrationFees();
  });

  function calculateArbitrationFees() {
    const amount = parseFloat(document.getElementById('amount').value) || 0;
    const caseType = document.getElementById('caseType').value;
    const refundType = document.getElementById('refundType').value;

    if (isNaN(amount) || amount <= 0) {
      // 如果没有填入金额或金额无效，则清空结果
      updateResultDisplay({});
      return;
    }

    let result = {};

    // 计算受理费
    if (caseType === 'general') {
      result.receptionFee = calculateGeneralReceptionFee(amount);
    } else if (caseType === 'special') {
      result.receptionFee = calculateSpecialReceptionFee(amount);
    } else if (caseType === 'onlineSingle') {
      result.receptionFee = calculateOnlineSingleReceptionFee(amount);
    } else if (caseType === 'onlineGroup100') {
      result.receptionFee = calculateOnlineGroup100ReceptionFee(amount);
    } else if (caseType === 'onlineGroup1000') {
      result.receptionFee = calculateOnlineGroup1000ReceptionFee(amount);
    }

    // 计算处理费
    if (result.receptionFee > 0 && caseType !== 'special' && caseType !== 'onlineSingle' && caseType !== 'onlineGroup100' && caseType !== 'onlineGroup1000') {
      result.handlingFee = result.receptionFee * 0.2;
      if (amount <= 50000) {
        result.handlingFee = 0; // 争议数额为人民币5万元以下的，处理费免收
      }
    } else {
      result.handlingFee = 0;
    }

    // 计算退费
    result.refund = calculateRefund(result.receptionFee, result.handlingFee, refundType);

    // 计算合计费用
    result.totalFee = (result.receptionFee + result.handlingFee - result.refund).toFixed(2);

    // 显示结果
    updateResultDisplay(result);
  }

  // 其他函数保持不变


  function calculateGeneralReceptionFee(amount) {
    if (amount <= 1000) return 100;
    if (amount > 1000 && amount <= 50000) return 100 + (amount - 1000) * 0.05;
    if (amount > 50000 && amount <= 100000) return 2550 + (amount - 50000) * 0.04;
    if (amount > 100000 && amount <= 200000) return 4550 + (amount - 100000) * 0.03;
    if (amount > 200000 && amount <= 500000) return 7550 + (amount - 200000) * 0.02;
    if (amount > 500000 && amount <= 1000000) return 13550 + (amount - 500000) * 0.01;
    if (amount > 1000000) return 18550 + (amount - 1000000) * 0.005;
    return Math.round(result);
  }

  function calculateSpecialReceptionFee(amount) {
    if (amount <= 500000) return 1000;
    if (amount > 500000 && amount <= 1000000) return 2000;
    if (amount > 1000000 && amount <= 5000000) return 5000;
    if (amount > 5000000 && amount <= 10000000) return 10000;
    if (amount > 10000000 && amount <= 100000000) return amount * 0.001;
    if (amount > 100000000) return 100000;
    return 0;
  }

  function calculateOnlineSingleReceptionFee(amount) {
    return calculateGeneralReceptionFee(amount) * 0.3;
  }

  function calculateOnlineGroup100ReceptionFee(amount) {
    if (amount <= 200000) return amount * 0.005;
    if (amount > 200000 && amount <= 500000) return amount * 0.004;
    if (amount > 500000 && amount <= 1000000) return amount * 0.003;
    if (amount > 1000000 && amount <= 5000000) return amount * 0.002;
    if (amount > 5000000) return amount * 0.0015;
    return 0;
  }

  function calculateOnlineGroup1000ReceptionFee(amount) {
    if (amount <= 50000) return 50;
    if (amount > 50000 && amount <= 100000) return 100;
    if (amount > 100000 && amount <= 1000000) return calculateOnlineGroup100ReceptionFee(amount) / 2;
    if (amount > 1000000) return calculateOnlineGroup100ReceptionFee(amount);
    return 0;
  }

  function calculateRefund(receptionFee, handlingFee, refundType) {
    let refund = 0;

    if (refundType === 'beforeNotice') {
      refund = receptionFee + (handlingFee * 0.5);
    } else if (refundType === 'beforePanel') {
      refund = receptionFee + (handlingFee * 0.3);
    } else if (refundType === 'afterPanelNotHearing') {
      refund = (receptionFee * 0.5) + (handlingFee * 0.5); // 处理费不退
    } else if (refundType === 'afterPanelAndHearing') {
      refund = 0; // 原则上不予退回
    } else if (refundType === 'networkBeforeNotice') {
      refund = 100; // 网络仲裁案件的退费标准
    } else if (refundType === 'networkAfterPanelNotHearing') {
      refund = 200; // 网络仲裁集团案件的退费标准
    } else if (refundType === 'networkAfterPanelAndHearing') {
      refund = 400; // 网络仲裁集团案件的退费标准
    }

    return refund;
  }

  function formatNumber(num) {
    // 确保 num 是一个数字
    if (typeof num !== 'number') {
        console.warn('formatNumber received a non-number value:', num);
        num = Number(num);
    }
    
    // 检查 num 是否为有效数字
    if (isNaN(num)) {
        console.error('Invalid number in formatNumber:', num);
        return '0.00';
    }
    
    return num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  function updateResultDisplay(result) {
    const display = document.querySelector('.results');
    display.innerHTML = '';

    // 添加超链接
    display.innerHTML += '<p><a href="哈尔滨仲裁委员会仲裁收费办法.html" target="_blank">《哈尔滨仲裁委员会仲裁收费办法》</a></p>';

    if (Object.keys(result).length > 0) {
      for (const [key, value] of Object.entries(result)) {
        if (value > 0 || key === 'totalFee') {
          display.innerHTML += `<p class="result-item">${translateKey(key)}: ${formatNumber(value)}元</p>`;
        }
      }
    } else {
      display.innerHTML += '<p>请输入有效的争议金额。</p>';
    }
  }

  function translateKey(key) {
    switch (key) {
      case 'receptionFee': return '受理费';
      case 'handlingFee': return '处理费';
      case 'refund': return '退费';
      case 'totalFee': return '合计费用';
      default: return key;
    }
  }

  // 添加事件监听器
  document.getElementById('amount').addEventListener('input', calculateArbitrationFees);
  document.getElementById('caseType').addEventListener('change', calculateArbitrationFees);
  document.getElementById('refundType').addEventListener('change', calculateArbitrationFees);

  //诉讼费计算器
document.addEventListener('DOMContentLoaded', function() {
    // 添加提交按钮的事件监听器
    document.getElementById('submitBtn').addEventListener('click', calculateCaseFees);
});

function calculateCaseFees() {
    const amount = parseFloat(document.getElementById('caseAmount').value);
    const caseType = document.getElementById('caseTypeSelect').value;

    let result = {
        caseHandlingFee: 0,
        preservationFee: 0,
        enforcementFee: 0,
        paymentOrderFee: 0,
        publicNoticeFee: 0,
        arbitrationConfirmationFee: 0,
        bankruptcyFee: 0,
        halfCaseHandlingFee: 0
    };

    switch (caseType) {
        case 'property':
            result.caseHandlingFee = calculatePropertyCaseFee(amount);
            break;
        case 'divorce':
            result.caseHandlingFee = calculateDivorceCaseFee(amount);
            break;
        case 'personalityRights':
            result.caseHandlingFee = calculatePersonalityCaseFee(amount);
            break;
        case 'otherNonProperty':
            result.caseHandlingFee = calculateNonPropertyCaseFee();
            break;
        case 'intellectualPropertyNoAmount':
            result.caseHandlingFee = calculateIPCaseFee(false);
            break;
        case 'laborDispute':
            result.caseHandlingFee = calculateLaborDisputeCaseFee();
            break;
        case 'specialAdministrative':
            result.caseHandlingFee = calculateSpecialAdministrativeCaseFee();
            break;
        case 'generalAdministrative':
            result.caseHandlingFee = calculateOtherAdministrativeCaseFee();
            break;
        case 'jurisdictionObjection':
            result.caseHandlingFee = calculateJurisdictionObjectionFee();
            break;
    }

    // 计算其他费用
    result.preservationFee = calculatePreservationFee(amount);
    result.enforcementFee = calculateEnforcementFee(amount);
    result.paymentOrderFee = result.caseHandlingFee / 3;
    result.publicNoticeFee = 100; // 固定费用
    result.arbitrationConfirmationFee = 400; // 固定费用
    result.halfCaseHandlingFee = result.caseHandlingFee / 2;


    // 计算破产费
    result.bankruptcyFee = Math.min(result.caseHandlingFee / 2, 300000);

    displayResult(result);
}

// 具体计算函数实现
function calculatePropertyCaseFee(amount) {
    // 财产案件费用计算
    let fee = 0;

    if (amount <= 10000) {
        fee += 50;
    } else {
        // 超过1万元部分开始计算
        fee += 50; // 首先加上基础费用50元

        if (amount > 10000) {
            fee += (Math.min(amount, 100000) - 10000) * 0.025; // 超过1万至10万的部分按2.5%
        }

        if (amount > 100000) {
            fee += (Math.min(amount, 200000) - 100000) * 0.02; // 超过10万至20万的部分按2%
        }

        if (amount > 200000) {
            fee += (Math.min(amount, 500000) - 200000) * 0.015; // 超过20万至50万的部分按1.5%
        }

        if (amount > 500000) {
            fee += (Math.min(amount, 1000000) - 500000) * 0.01; // 超过50万至100万的部分按1%
        }

        if (amount > 1000000) {
            fee += (Math.min(amount, 2000000) - 1000000) * 0.009; // 超过100万至200万部分按0.9%
        }

        if (amount > 2000000) {
            fee += (Math.min(amount, 5000000) - 2000000) * 0.008; // 超过200万至500万的部分按0.8%
        }

        if (amount > 5000000) {
            fee += (Math.min(amount, 10000000) - 5000000) * 0.007; // 超过500万至1000万的部分按0.7%
        }

        if (amount > 10000000) {
            fee += (Math.min(amount, 20000000) - 10000000) * 0.006; // 超过过1000万至2000万的部分按0.6%
        }

        if (amount > 20000000) {
            fee += (amount - 20000000) * 0.005; // 超过2000万的部分按0.5%
        }
    }

    return fee;
}

function calculateDivorceCaseFee(amount) {
    // 离婚案件费用计算
    const baseFee = 300; // 基础费用
    const thresholdAmount = 200000; // 财产总额阈值

    // 如果涉财产分割且总额超过20万元
    if (amount > thresholdAmount) {
        // 计算超出部分的费用
        const excessFee = (amount - thresholdAmount) * 0.005;
        // 总费用为基础费用加上超出部分的费用
        const totalFee = baseFee + excessFee;
        return totalFee;
    } else {
        // 没有超出部分，直接返回基础费用
        return baseFee;
    }
}

function calculatePersonalityCaseFee(amount) {
    // 人格权案件费用计算
    let baseFee = 500; // 基础费用
    let fee = baseFee;

    if (amount > 50000 && amount <= 100000) {
        fee += (amount - 50000) * 0.01; // 超过5万到10万的部分按1%
    } else if (amount > 100000) {
        fee += 50000 * 0.01; // 5万到10万之间的费用
        fee += (amount - 100000) * 0.005; // 超过10万的部分按0.5%
    }

    return fee;
}

function calculateNonPropertyCaseFee() {
    // 其他非财产案件费用计算
    return 100;
}

function calculateIPCaseFee(hasAmount) {
    // 知识产权案件费用计算（无金额按照500-1000标准计算，这里按最高计算）
    return 1000;

}

function calculateLaborDisputeCaseFee() {
    // 劳动争议案件费用计算
    return 10;
}

function calculateSpecialAdministrativeCaseFee() {
    // 特殊行政案件费用计算
    return 100;
}

function calculateOtherAdministrativeCaseFee() {
    // 其他行政案件费用计算
    return 50;
}

function calculateJurisdictionObjectionFee() {
    // 管辖异议不成立费用计算
    return 100;
}

function calculatePreservationFee(amount) {
    // 保全费用计算
    let fee = 0;

    if (amount <= 1000) {
        fee = 30;
    } else {
        fee = 30; // 不超过1000元的部分

        if (amount > 1000 && amount <= 100000) {
            fee += (amount - 1000) * 0.01; // 超过1000元至10万元的部分
        } else if (amount > 100000) {
            fee += (100000 - 1000) * 0.01; // 从1000元到10万元的费用
            fee += (amount - 100000) * 0.005; // 超过10万元的部分
        }

        // 确保费用不超过5000元
        fee = Math.min(fee, 5000);
    }

    return fee;
}

function calculateEnforcementFee(amount) {
    // 执行费用计算
    let fee = 0;

    if (amount <= 10000) {
        fee = 50;
    } else {
        fee = 50; // 不超过1万元的部分

        if (amount > 10000 && amount <= 500000) {
            fee += (amount - 10000) * 0.015; // 超过1万元至50万元的部分
        } else if (amount > 500000 && amount <= 5000000) {
            fee += (500000 - 10000) * 0.015; // 从1万元到50万元的费用
            fee += (amount - 500000) * 0.01; // 超过50万元至500万元的部分
        } else if (amount > 5000000 && amount <= 10000000) {
            fee += (500000 - 10000) * 0.015; // 从1万元到50万元的费用
            fee += (5000000 - 500000) * 0.01; // 从50万元到500万元的费用
            fee += (amount - 5000000) * 0.005; // 超过500万元至1000万元的部分
        } else if (amount > 10000000) {
            fee += (500000 - 10000) * 0.015; // 从1万元到50万元的费用
            fee += (5000000 - 500000) * 0.01; // 从50万元到500万元的费用
            fee += (5000000) * 0.005; // 从500万元到1000万元的费用
            fee += (amount - 10000000) * 0.001; // 超过1000万元的部分
        }
    }

    return fee;
}

function formatNumber(num) {
    // 确保 num 是一个数字
    if (typeof num !== 'number') {
        console.warn('formatNumber received a non-number value:', num);
        num = Number(num);
    }
    
    // 检查 num 是否为有效数字
    if (isNaN(num)) {
        console.error('Invalid number in formatNumber:', num);
        return '0.00';
    }
    
    return num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function displayResult(result) {
    const resultDiv = document.getElementById('caseFeeResults');
    resultDiv.innerHTML = `
        <p class="result-item">案件受理费: ${formatNumber(Number(result.caseHandlingFee))}元</p>
        <p class="result-item">保全费: ${formatNumber(Number(result.preservationFee))}元</p>
        <p class="result-item">执行费: ${formatNumber(Number(result.enforcementFee))}元</p>
        <p class="result-item">申请支付令费用: ${formatNumber(Number(result.paymentOrderFee))}元</p>
        <p class="result-item">申请公示催告费用: ${formatNumber(Number(result.publicNoticeFee))}元</p>
        <p class="result-item">申请确认仲裁或撤销仲裁费用: ${formatNumber(Number(result.arbitrationConfirmationFee))}元</p>
        <p class="result-item">破产费用: ${formatNumber(Number(result.bankruptcyFee))}元</p>
        <p class="result-item">受理费减半费用: ${formatNumber(Number(result.halfCaseHandlingFee))}元</p>
    `;
}


// 科学计算器功能#2024-10-06
$(document).ready(function() {
    var entry = '';
    var ans = '';
    var current = '';
    var log = '';
    var decimal = true;
    var reset = '';

    function round(val) {
        val = val.toString().split('');
        if (val.indexOf('.') !== -1) {
            var valTest = val.slice(val.indexOf('.') + 1, val.length);
            val = val.slice(0, val.indexOf('.') + 1);
            var i = 0;
            while (valTest[i] < 1) {
                i++
            }
            valTest = valTest.join('').slice(0, i + 2);
            if (valTest[valTest.length-1] === '0') {
                valTest = valTest.slice(0, -1);
            }
            return val.join('') + valTest;
        } else {
            return val.join('');
        }
    }

    $('.calculator button').click(function() {
        entry = $(this).attr("value");
        
        if (reset) {
            if (entry === '/' || entry === '*' || entry === '-' || entry === '+') {
                log = ans;
            } else {
                ans = '';
            }
        }
        reset = false;

        if (entry === 'ac' || entry === 'ce' && current === 'noChange') {
            ans = '';
            current = '';
            entry = '';
            log = '';
            $('#history').text('0');
            $('#answer').text('0');
            decimal = true;
        } else if (entry === 'ce') {
            $('#history').text(log.slice(0, -current.length));
            log = log.slice(0, -current.length);
            ans = ans.slice(0, -current.length);
            current = ans;
            if (log.length === 0 || log === ' ') {
                $('#history').text('0');
            }
            $('#answer').text('0');
            entry = '';
            decimal = true;
        }

        // 防止多个小数点
        if (entry === '.' && !decimal) {
            entry = '';
        }

        // 防止不正确的首位数字
        if (ans.length === 0 && isNaN(entry) && entry !== '.' || ans.length === 0 && entry === '0') {
            entry = '';
            ans = '';
        }

        // 防止额外的运算符
        if (current !== 'noChange') {
            if (current === '' && isNaN(entry) && entry !== '.' || isNaN(current) && isNaN(entry) && entry !== '.') {
                entry = '';
            }
        }

        // 数字组合
        while (Number(entry) || entry === '0' || current === '.') {
            if (isNaN(current) && entry === '0' && current !== '.') {
                entry = '';
            } else if (isNaN(current) && Number(entry) && current !== '.') {
                current = '';
            }
            if (entry === '.') {
                decimal = false;
            }
            if (current === '0.' && isNaN(entry)) {
                entry = '';
            } else {
                if (current[current.length - 1] === '.') {
                    current = current.concat(entry);
                } else {
                    current += entry;
                }
                ans += entry;
                $('#answer').text(current);
                log += entry;
                $('#history').text(log);
                entry = '';
            }
        }

        // 运算列表
        if (entry === '.') {
            if (current === '' || isNaN(current[current.length - 1])) {
                current = '0.';
                ans += entry;
                $('#answer').text('0.');
                log += current;
                $('#history').text(log);
            } else {
                current = current.concat('.');
                ans = ans.concat('.');
                log = ans;
                $('#history').text(ans);
                $('#answer').text(current);
            }
            entry = '';
            decimal = false;
        } else if (entry === '/' || entry === '*' || entry === '-' || entry === '+') {
            current = entry;
            ans = round(eval(ans)) + current;
            log += current;
            $('#history').text(log);
            $('#answer').text(current);
            entry = '';
            decimal = true;
        } else if (entry === '=') {
            if (current[current.length - 1] === '.') {
                entry = '';
            } else {
                current = eval(ans).toString();
                $('#answer').text(round(eval(ans)));
                ans = round(eval(ans));
                log += entry + ans;
                $('#history').text(log);
                log = ans;
                entry = '';
                reset = true;
                decimal = true;
            }
            current = 'noChange';
        }

        if (reset) {
            log = '';
        }

        // 最大位数限制
        if ($('#answer').text().length > 20 || $('#history').text().length > 32) {
            $('#answer').text('错误');
            $('#history').text('已达到位数限制');
            current = '';
            ans = '';
            log = '';
            decimal = true;
        }
    });
});


// 在文件底部添加这段代码    ---便签功能
document.addEventListener('DOMContentLoaded', function() {
    const notepadTextarea = document.getElementById('temp-note');
    
    // 从本地存储加载便签内容
    notepadTextarea.value = localStorage.getItem('tempNoteContent') || '';
    
    // 当内容变化时保存到本地存储
    notepadTextarea.addEventListener('input', function() {
        localStorage.setItem('tempNoteContent', this.value);
    });
});
