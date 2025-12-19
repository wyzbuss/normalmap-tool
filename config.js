// ================= 全局配置文件 =================

const AppConfig = {
    // 定义顶部的“游戏工具矩阵”导航
    // 只放相关的工具，DB和WebM不放这里以免用户困惑
    sites: [
        {
            id: 'packer',
            name: 'Channel Packer',
            url: 'https://channelpacker.com',
            isExternal: true // 主站是 React 做的，算外部链接
        },
        {
            id: 'normalmap',
            name: 'Normal Map Gen',
            url: 'https://normalmap.channelpacker.com', // 你的新域名
            isExternal: false
        },
        // 以后如果有新的游戏工具（比如贴图缩放、格式转换），在这里添加：
        /*
        {
            id: 'resizer',
            name: 'Texture Resizer',
            url: 'https://resize.channelpacker.com',
            isExternal: false
        },
        */
    ],

    // 当前网站的 ID (用于高亮显示当前页)
    // 部署 Normal Map 网站时，保持这个值为 'normalmap'
    currentSiteId: 'normalmap',
};