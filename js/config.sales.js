/* ============================================================
   《项目管理的段位测评报告》 V5.0 — 销售 / 资料配置（独立文件）
   ------------------------------------------------------------
   更换销售联系方式、二维码、资料链接时，只需改本文件。
   每个字段留空字符串 "" 即表示「待配置」，页面会自动隐藏对应
   入口并给出中性提示，不会渲染任何失效的占位链接。

   待配置字段清单（填真实信息即可，无需改 engine.js / index.html）：
     1. V5.SALES[来源].name           顾问姓名
     2. V5.SALES[来源].contactType     联系方式类型（文案，如「企业微信」）
     3. V5.SALES[来源].contactUrl      联系入口链接
     4. V5.SALES[来源].qrUrl           二维码图片地址
     5. V5.MATERIALS[路径].title        该路径资料名称（可覆盖默认）
     6. V5.MATERIALS[路径].url         该路径资料下载地址
   ============================================================ */
window.V5 = window.V5 || {};

/* 全局配置说明（页面不展示，仅供维护者阅读与测试断言） */
V5.SALES_META = {
    configured: false, // 是否已填入真实信息；false 时页面按「待配置」处理
    pendingNote: '顾问联系方式、二维码与资料链接尚未配置，正式发布前请在 js/config.sales.js 中填入。'
};

/* 销售来源：URL 参数 ?source=sales001 对应此处的 key */
V5.SALES = {
    'sales001': {
        name: '',                    // 待配置：顾问姓名
        contactType: '企业微信',      // 待配置：按实际联系方式填写
        contactUrl: '',              // 待配置：联系入口链接
        qrUrl: '',                   // 待配置：二维码图片地址
        note: '领取与你发展方向匹配的成长资料'
    }
};

/* 默认来源：未带 ?source= 时使用（留空 = 不展示具体销售） */
V5.SALES_DEFAULT = { name: '', contactType: '', contactUrl: '', qrUrl: '', note: '' };

/* 资料库：按匹配到的路径（A/B/C）提供下载链接（url 留空 = 待配置） */
V5.MATERIALS = {
    A: { title: '', url: '' },   // 覆盖 V5.MATERIALS_DEF.A.title 或留空用默认
    B: { title: '', url: '' },
    C: { title: '', url: '' }
};
