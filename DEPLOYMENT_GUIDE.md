# 🔧 Production Deployment - Chunk Loading Fix

## Problem Identified ⚠️

**Error**: "Cannot read properties of undefined (reading 'createContext')" on production server  
**Cause**: JavaScript chunk files failing to load on nginx server  
**Works on localhost**: Because Vite dev server serves files differently  
**Root Issue**: Nginx not properly serving code-split chunks or browser cache interference  

---

## Solution Implemented ✅

### 1. Error Handling in `src/main.tsx`
Added global error listeners for chunk loading failures:
- ✅ Detects "Loading chunk X failed" errors
- ✅ Detects failed dynamic imports
- ✅ Shows user-friendly error message
- ✅ Automatically reloads page with fresh assets
- ✅ Prevents infinite reload loops

### 2. HTML Error Fallback in `index.html`
Added user-friendly error UI:
- ✅ Shows message when chunks fail to load
- ✅ Manual refresh button for users
- ✅ Cache clearing guidance

### 3. Vite Configuration Updates in `vite.config.ts`
- ✅ Added explicit `base: "/"` for root path
- ✅ Custom chunk naming for better debugging
- ✅ Changed console/debugger removal to production-only
- ✅ Set target to ES2020 for better compatibility

### 4. Nginx Configuration Template in `nginx.conf`
Professional nginx setup with:
- ✅ SPA routing (try_files for all paths)
- ✅ Proper cache headers (1-year for hashed assets, short for HTML)
- ✅ Gzip compression enabled
- ✅ Security headers added
- ✅ API proxy configuration
- ✅ SSL/HTTPS setup
- ✅ Proper error handling

---

## Deployment Steps

### Step 1: Rebuild with New Config
```bash
cd some-frontend
npm run build
```

Expected output:
- ✅ No errors
- ✅ Gzip/Brotli compression completed
- ✅ All chunks properly named
- ✅ dist/ folder ready

### Step 2: Deploy to Production Server

#### Option A: Direct File Copy
```bash
# From your local machine
scp -r dist/* user@smilehealth.ca:/var/www/smilehealth/dist/

# Or sync with rsync (better for updates)
rsync -avz --delete dist/ user@smilehealth.ca:/var/www/smilehealth/dist/
```

#### Option B: Git-based Deployment (if using CI/CD)
```bash
git add .
git commit -m "Fix: Add chunk loading error handling & nginx config"
git push origin master
# Netlify auto-deploys, or trigger your deployment service
```

### Step 3: Update Nginx Configuration

#### On Your Server:
```bash
# SSH into your server
ssh user@smilehealth.ca

# Backup current config (if exists)
sudo cp /etc/nginx/sites-available/smilehealth /etc/nginx/sites-available/smilehealth.backup

# Create new config from template
sudo nano /etc/nginx/sites-available/smilehealth
# Or upload the nginx.conf file from this repo

# Update the paths in nginx.conf:
# - Change /var/www/smilehealth/dist to your actual path
# - Update server_name domains
# - Update certificate paths (if using SSL)
```

#### Nginx Config Template Locations:
```
Symlink to enabled sites:
sudo ln -s /etc/nginx/sites-available/smilehealth /etc/nginx/sites-enabled/

Or if using single config:
sudo cp nginx.conf /etc/nginx/nginx.conf
```

### Step 4: Test and Reload Nginx
```bash
# Test config is valid (IMPORTANT - do this first!)
sudo nginx -t
# Should output: nginx: OK

# Reload nginx (not restart - keeps connections alive)
sudo systemctl reload nginx

# Or manually:
sudo systemctl restart nginx

# Check status
sudo systemctl status nginx
```

### Step 5: Verify Deployment

#### Clear Browser Cache
```
Chrome: Ctrl+Shift+Delete (or Cmd+Shift+Delete on Mac)
Firefox: Ctrl+Shift+Delete
Safari: Develop → Empty Caches
```

#### Test the Site
1. Visit https://smilehealth.ca in browser
2. Open DevTools (F12)
3. Go to Console tab
4. Check for errors
5. Go to Network tab
6. Reload page (Ctrl+R)
7. Should see:
   - ✅ No red errors
   - ✅ Chunks loading with 200 status
   - ✅ Compressed assets (.gz or .br files)
   - ✅ Proper Cache-Control headers

---

## Troubleshooting

### Chunks Still Failing to Load

**Symptom**: "Loading chunk failed" still appearing

**Fix 1**: Check nginx is serving files correctly
```bash
# SSH to server
curl -I https://smilehealth.ca/assets/vendor-react-*.js
# Should return: HTTP/2 200 ✅

# If 404:
ls -la /var/www/smilehealth/dist/assets/
# Verify files exist, correct permissions
chmod -R 755 /var/www/smilehealth/dist/
```

**Fix 2**: Clear nginx cache
```bash
sudo systemctl stop nginx
sudo rm -rf /var/cache/nginx/*
sudo systemctl start nginx
```

**Fix 3**: Check nginx error logs
```bash
tail -50 /var/log/nginx/smilehealth_error.log
tail -50 /var/log/nginx/error.log  # Or combined error log
```

### CORS or Cache Issues

**Check Cache Headers**:
```bash
curl -I https://smilehealth.ca/index.html
# Should show: Cache-Control: public, max-age=0, must-revalidate

curl -I https://smilehealth.ca/assets/vendor-react-*.js
# Should show: Cache-Control: public, immutable
```

**Clear Edge Cache** (if using Cloudflare/CDN):
1. Go to Cloudflare dashboard
2. Purge cache → Purge everything
3. Wait 5 minutes for propagation

### Gzip Not Working

**Check if enabled**:
```bash
curl -H "Accept-Encoding: gzip" -I https://smilehealth.ca/assets/vendor-react-*.js
# Should include: Content-Encoding: gzip
```

**If not showing gzip**:
1. Verify nginx.conf has gzip enabled (already in template)
2. Check file sizes are > 1KB (gzip threshold)
3. Restart nginx: `sudo systemctl restart nginx`

### Old Version Still Showing

**Browser Cache**:
- Hard refresh: Ctrl+Shift+R (or Cmd+Shift+R)
- Clear all cache: Ctrl+Shift+Delete
- Open in incognito/private mode

**Nginx Cache**:
```bash
sudo rm -rf /var/cache/nginx/*
sudo systemctl reload nginx
```

**CDN Cache** (if using):
- Purge cache from CDN dashboard
- Wait for propagation (5-15 minutes)

---

## Verification Checklist

- [ ] **Local Build Works**
  ```bash
  npm run build  # ✅ No errors
  npm run preview  # ✅ Loads fine on localhost:4173
  ```

- [ ] **Files Uploaded**
  ```bash
  ls -la /var/www/smilehealth/dist/assets/ | wc -l  # Should show 45+ files
  ```

- [ ] **Nginx Config Valid**
  ```bash
  sudo nginx -t  # ✅ Shows "OK"
  ```

- [ ] **Nginx Running**
  ```bash
  sudo systemctl status nginx  # ✅ Shows "active (running)"
  ```

- [ ] **Site Loads**
  - ✅ Visit https://smilehealth.ca
  - ✅ No JavaScript errors in console
  - ✅ All chunks load with 200 status

- [ ] **Performance**
  - ✅ Check Network → see compressed files (.gz)
  - ✅ Check Response Headers → see Cache-Control headers
  - ✅ Page loads in < 3 seconds

- [ ] **No Error Message**
  - ✅ Error fallback div not showing
  - ✅ Console clean (no red errors)

---

## Performance Validation

### Check Nginx Serving Compressed Files
```bash
# Request gzipped version
curl -H "Accept-Encoding: gzip" \
  -H "User-Agent: Mozilla/5.0" \
  https://smilehealth.ca/assets/vendor-react-*.js \
  | gunzip | head -100

# Should decompress and show JavaScript code ✅
```

### Monitor Nginx Access
```bash
tail -f /var/log/nginx/smilehealth.ca_access.log

# You should see entries like:
# GET /assets/vendor-react-*.js HTTP/2" 200 ... "gzip"
```

---

## Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| "Cannot read createContext" | Chunk load failure | Follow Troubleshooting above |
| 404 on chunks | Wrong path or file not uploaded | Check file exists, verify paths |
| Browser cache | Old version cached | Hard refresh or clear cache |
| Slow loads | Gzip not enabled | Check nginx.conf, restart nginx |
| CORS errors | API proxy issue | Check api_backend in nginx.conf |
| SSL certificate error | Expired cert | Renew with: `certbot renew` |
| High memory usage | Nginx performance | Check worker_connections, adjust |

---

## Nginx Performance Tuning (Optional)

### in `/etc/nginx/nginx.conf`:
```nginx
# Increase these values for better performance
worker_processes auto;  # Use all CPU cores
worker_connections 4096;  # More simultaneous connections

# Connection optimization
keepalive_timeout 70;
client_body_buffer_size 128k;
client_max_body_size 10m;

# For better streaming
output_buffers 16 32k;
postpone_output 1460;
```

Then reload:
```bash
sudo nginx -s reload
```

---

## After Deployment

1. **Monitor Errors**
   ```bash
   tail -f /var/log/nginx/smilehealth.ca_error.log
   # Should show minimal errors
   ```

2. **Check Site Performance**
   - Run PageSpeed Insights: https://pagespeed.web.dev
   - Should see improvement from Phase 1 optimization

3. **Test Across Browsers**
   - Chrome ✅
   - Firefox ✅
   - Safari ✅
   - Edge ✅
   - Mobile browsers ✅

4. **Monitor Real Users**
   - Use Google Analytics to check bounce rate
   - Monitor performance metrics
   - Should see improvement in Core Web Vitals

---

## Rollback (if needed)

```bash
# Restore from backup
sudo cp /etc/nginx/sites-available/smilehealth.backup /etc/nginx/sites-available/smilehealth

# Copy previous dist (if you have backup)
rsync -avz backup-dist/ /var/www/smilehealth/dist/

# Reload nginx
sudo systemctl reload nginx
```

---

## Support Resources

- [Nginx Docs](https://nginx.org/en/docs/)
- [Vite Deployment](https://vitejs.dev/guide/build.html)
- [Troubleshooting Chunk Errors](https://github.com/vitejs/vite/discussions)
- [Cache Headers Best Practices](https://web.dev/http-cache/)

---

**All set!** Your app should now load properly on production with better error handling and chunk loading. 🚀
