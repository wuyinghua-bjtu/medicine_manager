#!/bin/bash
# 部署脚本 - 上传构建文件到服务器并重启 nginx

SERVER_USER="root"
SERVER_HOST="你的服务器IP"
SERVER_PATH="/var/www/medicine-manager"

echo "📦 开始构建..."
npm run build

echo "📤 上传到服务器..."
ssh ${SERVER_USER}@${SERVER_HOST} "mkdir -p ${SERVER_PATH}"
scp -r dist/* ${SERVER_USER}@${SERVER_HOST}:${SERVER_PATH}/

echo "🔄 重启 nginx..."
ssh ${SERVER_USER}@${SERVER_HOST} "nginx -s reload"

echo "✅ 部署完成!"
echo "🌐 访问地址: http://${SERVER_HOST}"
