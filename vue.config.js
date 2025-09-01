const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
    devServer: {
    https: true,  // 启用HTTPS
    allowedHosts: 'all'  // 允许所有主机访问
  }
})
