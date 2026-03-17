# Quick Diagnostic & Fix Commands

## Step 1: Check Current Nginx Config (on your server)
```bash
# SSH to your server
ssh user@smilehealth.ca

# Check if your nginx config has the SPA routing fix
grep -n "try_files" /etc/nginx/sites-available/smilehealth

# You should see:
# try_files $uri $uri/ /index.html;
# 
# If NOT present → config not updated yet
```

## Step 2: QUICK FIX - Currently Serving Wrong Files

The error "Cannot read chunk-Coffeef..." means chunks are returning 404 or wrong content.

### Option A: Use Netlify Instead of Nginx (Fastest)
If your site is also on Netlify (recommended), just update your domain DNS:
```
- Current: Points to your nginx server
- Change to: Points to Netlify deployment

Visit: https://app.netlify.com
1. Go to your site
2. Get your Netlify subdomain
3. Update DNS CNAME to point to Netlify
4. Site will work in 5 minutes
```

### Option B: Fix Nginx Manually (If you prefer nginx)
```bash
# 1. SSH to server
ssh user@smilehealth.ca

# 2. Get the nginx.conf from your repo and apply it
# Option B1: Download from GitHub
wget https://raw.githubusercontent.com/KyptronixTeam/some-frontend/master/nginx.conf

# Option B2: Or use this minimal SPA config:
sudo tee /etc/nginx/sites-available/smilehealth > /dev/null <<'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name smilehealth.ca www.smilehealth.ca;
    
    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name smilehealth.ca www.smilehealth.ca;

    # SSL certificates (update paths)
    ssl_certificate /etc/letsencrypt/live/smilehealth.ca/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/smilehealth.ca/privkey.pem;

    # Root directory
    root /var/www/smilehealth/dist;
    index index.html;

    # Gzip
    gzip on;
    gzip_types text/plain text/css application/javascript;

    # Cache headers
    location ~* ^/assets/.*\.[a-f0-9]{8}\.(js|css)$ {
        expires 365d;
        add_header Cache-Control "public, immutable";
    }

    location ~* \.(js|css|woff2)$ {
        expires 30d;
        add_header Cache-Control "public, must-revalidate";
    }

    # ✨ THIS IS THE CRITICAL PART ✨
    # SPA Routing: ALL paths go to index.html
    location / {
        try_files $uri $uri/ /index.html;
        add_header Cache-Control "public, max-age=0, must-revalidate";
    }

    # Don't cache HTML
    location = /index.html {
        add_header Cache-Control "public, max-age=0, must-revalidate";
    }

    error_page 404 /index.html;
}
EOF

# 3. Test the config
sudo nginx -t

# 4. If test passed, reload
sudo systemctl reload nginx

# 5. Clear nginx cache
sudo rm -rf /var/cache/nginx/*

# 6. Restart (full restart, not just reload)
sudo systemctl restart nginx

# 7. Check status
sudo systemctl status nginx
```

## Step 3: Verify Fix Works

```bash
# From your local machine, test the chunks are loading correctly
curl -I https://smilehealth.ca/assets/chunk-*.js

# Should return: HTTP/2 200
# If 404: files not uploaded or wrong root path

# Check actual file exists on server
ssh user@smilehealth.ca
ls -la /var/www/smilehealth/dist/assets/ | head -20
```

## Step 4: Verify in Browser

1. **Hard refresh** your browser:
   - Chrome: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
   - Firefox: Ctrl+Shift+R
   - Safari: Cmd+Shift+R

2. **Clear ALL cache**:
   - DevTools → Application → Clear storage → Clear site data
   - Then refresh

3. **Check console** (F12):
   - Should be COMPLETELY CLEAN (no red errors)
   - Should only see info/log messages

4. **Check Network tab**:
   - Reload page
   - Look for chunk-*.js files
   - ALL should show 200 status ✅
   - Not 404 ❌

## Step 5: If STILL Not Working

```bash
# Check nginx error log
ssh user@smilehealth.ca
tail -50 /var/log/nginx/error.log

# Common issues:
# 1. "Permission denied" → Fix file permissions:
sudo chmod -R 755 /var/www/smilehealth/dist

# 2. "Cannot find file" → Wrong root path in config:
# Check: root /var/www/smilehealth/dist;
# Verify path exists: ls -la /var/www/smilehealth/dist/

# 3. "Connection refused" → Check if nginx is running:
sudo systemctl status nginx

# 4. Still 404 on chunks → Verify dist/ was uploaded:
ls -la /var/www/smilehealth/dist/assets/ | grep chunk
# Should show many chunk-*.js files
```

## Fastest Solution: Use Netlify

If you're also using Netlify (easier):
1. Your code is already deployed there ✅
2. Just point your domain to Netlify
3. Everything will work immediately

**Steps**:
```
1. Visit: https://app.netlify.com
2. Find your site
3. Get the Netlify subdomain: something.netlify.app
4. Go to your domain registrar
5. Update DNS CNAME to point to Netlify
6. Wait 5-15 minutes for DNS propagation
7. Visit https://smilehealth.ca → Should work! ✅
```

## Which Should You Do?

**IF you want to use nginx** → Follow "Option B" above (full config)
**IF you want easiest solution** → Use Netlify (5 minutes, guaranteed to work)
**IF you're unsure** → Use Netlify, then we can optimize nginx later

Let me know which option you prefer and I can help with specific commands!
