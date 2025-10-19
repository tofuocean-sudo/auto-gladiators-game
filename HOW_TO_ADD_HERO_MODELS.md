# 如何加入自製英雄建模指南

這份指南將教你如何在《自動鬥士》遊戲中添加自定義的英雄視覺模型。

## 方法一：使用Emoji表情符號（最簡單）

這是目前遊戲使用的方法，最簡單且不需要任何圖片資源。

### 步驟：

1. 打開 `heroes.js` 文件
2. 找到你想修改的英雄定義
3. 修改 `icon` 屬性為你喜歡的emoji

```javascript
warrior: {
    id: 'warrior',
    name: '戰士',
    icon: '⚔️', // 修改這裡！你可以用任何emoji
    // ... 其他屬性
}
```

### 推薦的Emoji選項：

**戰士類：** ⚔️ 🗡️ 🛡️ 👹 👺 🧝 🧙‍♂️  
**法師類：** 🔮 🧙 ✨ 🌟 💫 ⭐ 🔥 ❄️  
**刺客類：** 🗡️ 🥷 👤 🌑 💨 ⚡  
**坦克類：** 🛡️ 🏰 🧱 🗿 🦏 🦛  
**遊俠類：** 🏹 🎯 🦅 🐆 🌿 🍃  

## 方法二：使用圖片文件（進階）

如果你想使用自己繪製或下載的圖片作為英雄模型。

### 步驟：

1. **準備圖片文件**
   - 推薦尺寸：200x200 像素或 400x400 像素（正方形）
   - 格式：PNG（支持透明背景）或 JPG
   - 文件大小：建議小於 500KB

2. **創建圖片資料夾**
   ```bash
   mkdir /home/ubuntu/auto-gladiators-game/images
   mkdir /home/ubuntu/auto-gladiators-game/images/heroes
   ```

3. **放置圖片文件**
   - 將你的英雄圖片放入 `images/heroes/` 資料夾
   - 命名範例：`warrior.png`, `mage.png`, `assassin.png` 等

4. **修改 heroes.js**
   ```javascript
   warrior: {
       id: 'warrior',
       name: '戰士',
       icon: '⚔️', // emoji作為備用
       imageUrl: './images/heroes/warrior.png', // 添加圖片路徑
       // ... 其他屬性
   }
   ```

5. **修改 main.js 中的顯示邏輯**

   找到 `displayHeroSelection()` 函數，修改為：
   ```javascript
   displayHeroSelection() {
       const heroGrid = document.getElementById('heroGrid');
       heroGrid.innerHTML = '';

       Object.values(HEROES).forEach(hero => {
           const card = document.createElement('div');
           card.className = 'hero-card';
           
           // 如果有圖片，使用圖片；否則使用emoji
           const iconDisplay = hero.imageUrl 
               ? `<img src="${hero.imageUrl}" alt="${hero.name}" style="width: 100px; height: 100px; object-fit: cover; border-radius: 8px;">`
               : `<div class="hero-icon">${hero.icon}</div>`;
           
           card.innerHTML = `
               ${iconDisplay}
               <div class="hero-name">${hero.name}</div>
               <!-- ... 其他內容 -->
           `;
           card.onclick = () => this.selectHero(hero.id);
           heroGrid.appendChild(card);
       });
   }
   ```

## 方法三：使用3D模型或精靈圖（專業）

如果你想使用更複雜的視覺效果，如3D模型或動畫精靈圖。

### 使用Three.js顯示3D模型

1. **安裝Three.js**
   ```bash
   cd /home/ubuntu/auto-gladiators-game
   npm init -y
   npm install three
   ```

2. **準備3D模型文件**
   - 支持格式：GLTF (.gltf, .glb), FBX, OBJ
   - 推薦使用 .glb 格式（緊湊且高效）
   - 可從以下網站獲取免費模型：
     - Sketchfab (https://sketchfab.com)
     - Mixamo (https://www.mixamo.com)
     - TurboSquid (https://www.turbosquid.com)

3. **創建3D渲染器模塊**
   
   創建新文件 `hero-3d-renderer.js`：
   ```javascript
   import * as THREE from 'three';
   import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

   export class Hero3DRenderer {
       constructor(containerId, modelPath) {
           this.container = document.getElementById(containerId);
           this.modelPath = modelPath;
           this.init();
       }

       init() {
           // 創建場景
           this.scene = new THREE.Scene();
           
           // 創建相機
           this.camera = new THREE.PerspectiveCamera(
               75,
               this.container.offsetWidth / this.container.offsetHeight,
               0.1,
               1000
           );
           this.camera.position.z = 5;

           // 創建渲染器
           this.renderer = new THREE.WebGLRenderer({ alpha: true });
           this.renderer.setSize(
               this.container.offsetWidth,
               this.container.offsetHeight
           );
           this.container.appendChild(this.renderer.domElement);

           // 添加燈光
           const light = new THREE.AmbientLight(0xffffff, 0.5);
           this.scene.add(light);
           
           const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
           directionalLight.position.set(0, 1, 1);
           this.scene.add(directionalLight);

           // 加載模型
           this.loadModel();
           
           // 開始動畫循環
           this.animate();
       }

       loadModel() {
           const loader = new GLTFLoader();
           loader.load(
               this.modelPath,
               (gltf) => {
                   this.model = gltf.scene;
                   this.scene.add(this.model);
                   
                   // 調整模型大小和位置
                   this.model.scale.set(1, 1, 1);
                   this.model.position.set(0, 0, 0);
               },
               undefined,
               (error) => {
                   console.error('模型加載失敗:', error);
               }
           );
       }

       animate() {
           requestAnimationFrame(() => this.animate());
           
           // 旋轉模型
           if (this.model) {
               this.model.rotation.y += 0.01;
           }
           
           this.renderer.render(this.scene, this.camera);
       }
   }
   ```

4. **在遊戲中使用3D模型**
   ```javascript
   // 在英雄選擇畫面
   import { Hero3DRenderer } from './hero-3d-renderer.js';
   
   const warrior3D = new Hero3DRenderer('warrior-container', './models/warrior.glb');
   ```

### 使用精靈圖（Sprite Sheets）

精靈圖適合2D動畫，可以創建攻擊、移動等動作。

1. **準備精靈圖**
   - 將所有動畫幀排列在一張圖片上
   - 例如：8幀攻擊動畫，排成 8x1 的網格

2. **創建精靈動畫類**
   ```javascript
   export class SpriteAnimator {
       constructor(imagePath, frameWidth, frameHeight, frameCount) {
           this.image = new Image();
           this.image.src = imagePath;
           this.frameWidth = frameWidth;
           this.frameHeight = frameHeight;
           this.frameCount = frameCount;
           this.currentFrame = 0;
       }

       draw(ctx, x, y) {
           const frameX = (this.currentFrame % this.frameCount) * this.frameWidth;
           
           ctx.drawImage(
               this.image,
               frameX, 0,
               this.frameWidth, this.frameHeight,
               x, y,
               this.frameWidth, this.frameHeight
           );
       }

       nextFrame() {
           this.currentFrame = (this.currentFrame + 1) % this.frameCount;
       }
   }
   ```

## 方法四：使用線上圖片URL

如果你不想本地存儲圖片，可以使用線上圖片。

```javascript
warrior: {
    id: 'warrior',
    name: '戰士',
    icon: '⚔️',
    imageUrl: 'https://example.com/warrior-image.png', // 線上圖片URL
    // ... 其他屬性
}
```

## 推薦的免費資源網站

### 2D圖像資源：
- **OpenGameArt** (https://opengameart.org) - 免費遊戲美術資源
- **itch.io** (https://itch.io/game-assets/free) - 免費遊戲素材
- **Kenney** (https://kenney.nl) - 高質量免費遊戲素材
- **CraftPix** (https://craftpix.net/freebies/) - 2D遊戲素材

### 3D模型資源：
- **Sketchfab** (https://sketchfab.com/feed) - 大量免費3D模型
- **Mixamo** (https://www.mixamo.com) - 免費角色模型和動畫
- **Free3D** (https://free3d.com) - 免費3D模型庫
- **TurboSquid Free** (https://www.turbosquid.com/Search/3D-Models/free) - 免費3D模型

### AI生成圖像：
- **DALL-E** (https://openai.com/dall-e-2)
- **Midjourney** (https://www.midjourney.com)
- **Stable Diffusion** (https://stablediffusionweb.com)

## CSS樣式調整

如果你使用圖片，可能需要調整CSS：

```css
/* 在 styles.css 中添加 */
.hero-card img {
    width: 100px;
    height: 100px;
    object-fit: cover;
    border-radius: 8px;
    margin-bottom: 1rem;
}

.hero-battle-card img {
    width: 80px;
    height: 80px;
    object-fit: cover;
    border-radius: 8px;
    margin-bottom: 0.5rem;
}
```

## 性能優化建議

1. **圖片優化**
   - 使用適當的圖片尺寸（不要過大）
   - 壓縮圖片以減少加載時間
   - 使用WebP格式（現代瀏覽器支持）

2. **預加載圖片**
   ```javascript
   function preloadImages(imageUrls) {
       imageUrls.forEach(url => {
           const img = new Image();
           img.src = url;
       });
   }
   
   // 在遊戲開始時預加載所有英雄圖片
   const heroImages = Object.values(HEROES)
       .filter(h => h.imageUrl)
       .map(h => h.imageUrl);
   preloadImages(heroImages);
   ```

3. **使用CSS Sprites**
   - 將多個小圖片合併成一張大圖
   - 減少HTTP請求次數

## 總結

- **最簡單**：使用Emoji（方法一）✅ 當前使用
- **簡單**：使用靜態圖片（方法二）
- **中等**：使用精靈圖動畫（方法三）
- **複雜**：使用3D模型（方法三）

根據你的技術水平和需求選擇合適的方法。如果你是初學者，建議從Emoji或靜態圖片開始！
