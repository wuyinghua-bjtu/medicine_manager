# 华为云服务器部署指南

## 方式一：手动部署（推荐初次使用）

### 1. 本地构建
```bash
cd /Users/bytedance/Desktop/code/medicine_manager/web
npm run build
```

### 2. 服务器安装 nginx
```bash
# SSH 登录到服务器
ssh root@你的服务器IP

# 安装 nginx
yum install -y nginx   # CentOS 系统
# 或
apt install -y nginx   # Ubuntu/Debian 系统

# 启动 nginx
systemctl start nginx
systemctl enable nginx
```

### 3. 配置 nginx
```bash
# 在服务器上创建站点目录
mkdir -p /var/www/medicine-manager

# 创建 nginx 配置文件
vi /etc/nginx/conf.d/medicine-manager.conf
```

nginx 配置内容：
```nginx
server {
    listen 80;
    server_name 你的域名或IP;

    root /var/www/medicine-manager;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # 开启 gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

### 4. 上传文件到服务器
```bash
# 在本地执行（Mac 终端）
cd /Users/bytedance/Desktop/code/medicine_manager/web/dist

# 方式1: 使用 scp 上传
scp -r * root@你的服务器IP:/var/www/medicine-manager/

# 方式2: 使用 rsync 上传（推荐）
rsync -avz --delete ./ root@你的服务器IP:/var/www/medicine-manager/
```

### 5. 重启 nginx
```bash
# 在服务器上执行
nginx -t           # 测试配置
nginx -s reload    # 重载配置
```

### 6. 访问网站
在浏览器打开：`http://你的服务器IP`

---

## 方式二：使用一键部署脚本

### 1. 修改 deploy.sh 配置
编辑 `deploy.sh`，填入你的服务器信息：
```bash
SERVER_USER="root"
SERVER_HOST="你的服务器IP"
SERVER_PATH="/var/www/medicine-manager"
```

### 2. 执行部署
```bash
chmod +x deploy.sh
./deploy.sh
```

---

## 配置 HTTPS（可选但推荐）

### 使用 Let's Encrypt 免费证书

```bash
# 在服务器上安装 certbot
yum install -y certbot python3-certbot-nginx  # CentOS
# 或
apt install -y certbot python3-certbot-nginx  # Ubuntu

# 获取证书并自动配置 nginx
certbot --nginx -d 你的域名

# 自动续期
certbot renew --dry-run
```

修改 nginx 配置后：
```nginx
server {
    listen 443 ssl http2;
    server_name 你的域名;

    ssl_certificate /etc/letsencrypt/live/你的域名/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/你的域名/privkey.pem;

    root /var/www/medicine-manager;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}

# HTTP 自动跳转 HTTPS
server {
    listen 80;
    server_name 你的域名;
    return 301 https://$server_name$request_uri;
}
```

---

## 常见问题

### 1. 端口无法访问
检查华为云安全组是否开放 80 端口和 443 端口

### 2. 403 错误
检查文件权限：
```bash
chown -R nginx:nginx /var/www/medicine-manager  # CentOS
# 或
chown -R www-data:www-data /var/www/medicine-manager  # Ubuntu
chmod -R 755 /var/www/medicine-manager
```

### 3. 刷新页面 404
确保 nginx 配置中有 `try_files $uri $uri/ /index.html;`

---

## 更新部署

当代码修改后，只需重新构建并上传：
```bash
npm run build
rsync -avz --delete ./dist/ root@你的服务器IP:/var/www/medicine-manager/
```
