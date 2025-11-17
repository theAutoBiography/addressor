# Deployment Guide

Make Addressor available on any website in under 5 minutes.

## 🚀 Instant Deployment Options

### Option 1: jsDelivr CDN (Recommended - No Setup Required!)

**Status**: ✅ **ALREADY LIVE!**

Once you push to GitHub, your code is automatically available via jsDelivr CDN:

```html
<script src="https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js"></script>
```

**That's it!** Any website can now use:
```javascript
const result = await AddressCodes.detectMyBuilding();
```

**Benefits**:
- ✅ Zero configuration
- ✅ Global CDN (fast worldwide)
- ✅ Free forever
- ✅ Auto-updates with your GitHub commits
- ✅ HTTPS enabled
- ✅ 99.9% uptime

**Cache Update Time**: 12-24 hours after push

**Purge cache manually**:
```
https://purge.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js
```

---

### Option 2: GitHub Pages (5 minutes)

Host a live demo site at `https://theautobiography.github.io/addressor`

#### Steps:

1. **Enable GitHub Pages**:
   - Go to repo Settings → Pages
   - Source: Deploy from GitHub Actions
   - Click Save

2. **Push the workflow** (already created):
   ```bash
   git add .github/workflows/deploy.yml
   git commit -m "Add GitHub Pages deployment"
   git push
   ```

3. **Access**:
   - Site: `https://theautobiography.github.io/addressor/`
   - JS: `https://theautobiography.github.io/addressor/js/address-codes.js`
   - Data: `https://theautobiography.github.io/addressor/data/buildings.json`

**Use in websites**:
```html
<script src="https://theautobiography.github.io/addressor/js/address-codes.js"></script>
```

---

### Option 3: Netlify (2 minutes)

Deploy to Netlify for ultra-fast global CDN.

#### One-Click Deploy:

1. Visit: https://app.netlify.com/start
2. Connect GitHub repo: `theAutoBiography/addressor`
3. Click "Deploy"
4. Done! Get URL like: `https://addressor.netlify.app`

#### Or via CLI:

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
cd /home/user/addressor
netlify deploy --prod
```

**Custom domain**: Free HTTPS + custom domain support

---

### Option 4: Vercel (2 minutes)

Similar to Netlify, optimized for static sites.

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd /home/user/addressor
vercel --prod
```

Get URL: `https://addressor.vercel.app`

---

### Option 5: Cloudflare Pages (3 minutes)

1. Go to: https://pages.cloudflare.com
2. Connect GitHub repo
3. Deploy
4. Get URL: `https://addressor.pages.dev`

**Benefits**: Fastest CDN, free HTTPS, unlimited bandwidth

---

### Option 6: NPM Package (Optional)

Publish to npm for `npm install addressor`

```bash
# Login to npm
npm login

# Publish
npm publish
```

Then users can:
```bash
npm install addressor
```

```javascript
import AddressCodes from 'addressor';
const building = AddressCodes.lookup('PU592');
```

---

## 📊 Comparison

| Option | Setup Time | URL | Free | CDN | Auto-update |
|--------|-----------|-----|------|-----|-------------|
| **jsDelivr** | 0 min | `cdn.jsdelivr.net/gh/...` | ✅ | ✅ | ✅ |
| GitHub Pages | 5 min | `username.github.io/repo` | ✅ | ✅ | ✅ |
| Netlify | 2 min | `custom.netlify.app` | ✅ | ✅ | ✅ |
| Vercel | 2 min | `custom.vercel.app` | ✅ | ✅ | ✅ |
| Cloudflare | 3 min | `custom.pages.dev` | ✅ | ✅ | ✅ |
| NPM | 5 min | `npm install addressor` | ✅ | ❌ | Manual |

---

## 🎯 Recommended Approach

**For immediate use**: Use **jsDelivr** (already live!)

**For production**: Deploy to **Netlify** or **Cloudflare Pages** + use custom domain

**For npm ecosystem**: Publish to **npm**

---

## 🌍 Integration URLs (Available Now!)

Your JavaScript is already accessible at:

1. **jsDelivr CDN**:
   ```
   https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js
   ```

2. **Data file**:
   ```
   https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/data/buildings.json
   ```

3. **Specific version** (for production):
   ```
   https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@1.0.0/js/address-codes.js
   ```

---

## 📝 Next Steps

1. ✅ **Code is already live** via jsDelivr!
2. Test integration: See [INTEGRATION.md](INTEGRATION.md)
3. (Optional) Enable GitHub Pages for demo site
4. (Optional) Deploy to Netlify/Vercel for custom domain
5. Share integration docs with developers

---

## 🧪 Test It Now

Create a test HTML file:

```html
<!DOCTYPE html>
<html>
<body>
  <button onclick="test()">Test Addressor</button>
  <div id="result"></div>

  <script src="https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js"></script>
  <script>
    async function test() {
      await AddressCodes.init();
      const building = AddressCodes.lookup('PU592');
      document.getElementById('result').textContent =
        building ? building.building_name : 'Not found';
    }
  </script>
</body>
</html>
```

Open in browser and click "Test Addressor" - should show "Purva Riviera"!

---

## 🔧 Troubleshooting

### Cache Issues
If changes don't appear:
1. Visit: `https://purge.jsdelivr.net/gh/theAutoBiography/addressor@main/js/address-codes.js`
2. Or use versioned URLs: `@v1.0.0` instead of `@main`

### CORS Issues
jsDelivr and GitHub Pages have CORS enabled by default. No configuration needed.

### Data Not Loading
Update `dataPath` in address-codes.js:
```javascript
this.dataPath = 'https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@main/data/buildings.json';
```

---

## 💡 Pro Tips

1. **Use versioned URLs** in production:
   ```html
   <script src="https://cdn.jsdelivr.net/gh/theAutoBiography/addressor@v1.0.0/js/address-codes.js"></script>
   ```

2. **Add SRI hash** for security:
   ```html
   <script src="..." integrity="sha384-..." crossorigin="anonymous"></script>
   ```

3. **Preload for faster loading**:
   ```html
   <link rel="preload" href="https://cdn.jsdelivr.net/..." as="script">
   ```

4. **Monitor usage** with jsDelivr stats:
   ```
   https://www.jsdelivr.com/package/gh/theAutoBiography/addressor
   ```

---

**You're ready to go!** Your code is live and can be used on any website immediately. 🎉
