// ===========================================================================
//  YOUR PRODUCTS  -  edit this file to change what the shop sells.
//
//  Fields:  id     unique, lower-case, no spaces. The product photo is images/products/<id>.jpg
//           name   shown to customers          brand  used for filtering and colours
//           cat    consoles | games | accessories | digital | headphones | phones |
//                  speakers | watches | headsets | pc | lego | outdoor | toys
//           price  current price in GBP        was    (optional) old price, shown crossed out
//           deal   (optional) true = appears under "Deals"
//           toy    (optional) true = appears under "All Toys"
//           img    (optional) custom image path, otherwise images/products/<id>.jpg is used
//
//  PRICES ARE INDICATIVE - check every price against your supplier / the manufacturer's RRP.
// ===========================================================================
window.Shop = (function () {
  var IMG_DIR = "images/products/";
  var IMG_EXT = ".jpg";

  var products = [
    {"id": "ps5-disc", "name": "PlayStation 5 Console (Disc Edition)", "brand": "PlayStation", "cat": "consoles", "price": 569.99},
    {"id": "ps5-digital", "name": "PlayStation 5 Digital Edition", "brand": "PlayStation", "cat": "consoles", "price": 489.99},
    {"id": "ps5-pro", "name": "PlayStation 5 Pro", "brand": "PlayStation", "cat": "consoles", "price": 749.99},
    {"id": "xbox-series-x-digital", "name": "Xbox Series X 1TB Digital Edition", "brand": "Xbox", "cat": "consoles", "price": 619.99},
    {"id": "xbox-series-x-disc", "name": "Xbox Series X 1TB", "brand": "Xbox", "cat": "consoles", "price": 669.99},
    {"id": "xbox-series-s-512", "name": "Xbox Series S 512GB", "brand": "Xbox", "cat": "consoles", "price": 429.99},
    {"id": "switch-2", "name": "Nintendo Switch 2", "brand": "Nintendo", "cat": "consoles", "price": 419.99},
    {"id": "switch-oled", "name": "Nintendo Switch – OLED Model", "brand": "Nintendo", "cat": "consoles", "price": 309.99},
    {"id": "switch-neon", "name": "Nintendo Switch – Neon Blue/Neon Red Joy-Con", "brand": "Nintendo", "cat": "consoles", "price": 259.99},
    {"id": "gta-vi-ps5", "name": "Grand Theft Auto VI (PS5)", "brand": "PlayStation", "cat": "games", "price": 69.99},
    {"id": "gta-vi-xbox", "name": "Grand Theft Auto VI (Xbox Series X|S)", "brand": "Xbox", "cat": "games", "price": 69.99},
    {"id": "mario-kart-world", "name": "Mario Kart World (Nintendo Switch 2)", "brand": "Nintendo", "cat": "games", "price": 74.99},
    {"id": "zelda-ocarina-of-time", "name": "The Legend of Zelda: Ocarina of Time (Nintendo Switch 2)", "brand": "Nintendo", "cat": "games", "price": 59.99},
    {"id": "pikmin-4-switch-2", "name": "Pikmin 4: Nintendo Switch 2 Edition", "brand": "Nintendo", "cat": "games", "price": 49.99},
    {"id": "donkey-kong-bananza", "name": "Donkey Kong Bananza (Nintendo Switch 2)", "brand": "Nintendo", "cat": "games", "price": 59.99},
    {"id": "forza-horizon-6", "name": "Forza Horizon 6 (Xbox Series X|S)", "brand": "Xbox", "cat": "games", "price": 69.99},
    {"id": "ea-sports-fc-26", "name": "EA SPORTS FC 26 (PS5)", "brand": "PlayStation", "cat": "games", "price": 69.99},
    {"id": "ghost-of-yotei", "name": "Ghost of Yōtei (PS5)", "brand": "PlayStation", "cat": "games", "price": 69.99},
    {"id": "football-manager-27", "name": "Football Manager 27 (PS5)", "brand": "PlayStation", "cat": "games", "price": 44.99},
    {"id": "dualsense-white", "name": "DualSense Wireless Controller – White", "brand": "PlayStation", "cat": "accessories", "price": 64.99},
    {"id": "playstation-portal", "name": "PlayStation Portal Remote Player", "brand": "PlayStation", "cat": "accessories", "price": 199.99},
    {"id": "pulse-elite", "name": "PULSE Elite Wireless Headset", "brand": "PlayStation", "cat": "accessories", "price": 129.99},
    {"id": "xbox-wireless-controller", "name": "Xbox Wireless Controller – Carbon Black", "brand": "Xbox", "cat": "accessories", "price": 54.99},
    {"id": "xbox-elite-series-2", "name": "Xbox Elite Wireless Controller Series 2", "brand": "Xbox", "cat": "accessories", "price": 179.99},
    {"id": "switch-2-pro-controller", "name": "Nintendo Switch 2 Pro Controller", "brand": "Nintendo", "cat": "accessories", "price": 74.99},
    {"id": "psn-gift-card-10", "name": "PlayStation Store Gift Card £10", "brand": "PlayStation", "cat": "digital", "price": 10.0, "img": "images/products/psn-gift-card.jpg"},
    {"id": "psn-gift-card-25", "name": "PlayStation Store Gift Card £25", "brand": "PlayStation", "cat": "digital", "price": 25.0, "img": "images/products/psn-gift-card.jpg"},
    {"id": "psn-gift-card-50", "name": "PlayStation Store Gift Card £50", "brand": "PlayStation", "cat": "digital", "price": 50.0, "img": "images/products/psn-gift-card.jpg"},
    {"id": "xbox-gift-card-10", "name": "Xbox Gift Card £10", "brand": "Xbox", "cat": "digital", "price": 10.0, "img": "images/products/xbox-gift-card.jpg"},
    {"id": "xbox-gift-card-25", "name": "Xbox Gift Card £25", "brand": "Xbox", "cat": "digital", "price": 25.0, "img": "images/products/xbox-gift-card.jpg"},
    {"id": "xbox-gift-card-50", "name": "Xbox Gift Card £50", "brand": "Xbox", "cat": "digital", "price": 50.0, "img": "images/products/xbox-gift-card.jpg"},
    {"id": "nintendo-eshop-card-15", "name": "Nintendo eShop Gift Card £15", "brand": "Nintendo", "cat": "digital", "price": 15.0},
    {"id": "nintendo-eshop-card-25", "name": "Nintendo eShop Gift Card £25", "brand": "Nintendo", "cat": "digital", "price": 25.0},
    {"id": "sony-wh-1000xm6", "name": "Sony WH-1000XM6 Wireless Noise-Cancelling Headphones", "brand": "Sony", "cat": "headphones", "price": 329.99},
    {"id": "sony-wf-1000xm6", "name": "Sony WF-1000XM6 Wireless Earbuds", "brand": "Sony", "cat": "headphones", "price": 259.99},
    {"id": "airpods-pro-3", "name": "Apple AirPods Pro 3", "brand": "Apple", "cat": "headphones", "price": 219.0},
    {"id": "turtle-beach-stealth-700-gen-3", "name": "Turtle Beach Stealth 700 Gen 3 Wireless Gaming Headset", "brand": "Turtle Beach", "cat": "headphones", "price": 149.99},
    {"id": "iphone-17", "name": "Apple iPhone 17", "brand": "Apple", "cat": "phones", "price": 799.0},
    {"id": "galaxy-s26", "name": "Samsung Galaxy S26", "brand": "Samsung", "cat": "phones", "price": 879.0},
    {"id": "sony-ult-field-1", "name": "Sony ULT FIELD 1 Portable Speaker", "brand": "Sony", "cat": "speakers", "price": 89.99},
    {"id": "homepod-mini", "name": "Apple HomePod mini", "brand": "Apple", "cat": "speakers", "price": 99.0},
    {"id": "samsung-music-frame", "name": "Samsung Music Frame HW-LS60D", "brand": "Samsung", "cat": "speakers", "price": 249.0},
    {"id": "apple-watch-series-11", "name": "Apple Watch Series 11", "brand": "Apple", "cat": "watches", "price": 399.0},
    {"id": "apple-watch-se-3", "name": "Apple Watch SE 3", "brand": "Apple", "cat": "watches", "price": 249.0},
    {"id": "galaxy-watch-8", "name": "Samsung Galaxy Watch8", "brand": "Samsung", "cat": "watches", "price": 319.0},
    {"id": "meta-quest-3s", "name": "Meta Quest 3S 128GB", "brand": "Meta", "cat": "headsets", "price": 289.99},
    {"id": "meta-quest-3", "name": "Meta Quest 3 512GB", "brand": "Meta", "cat": "headsets", "price": 479.99},
    {"id": "logitech-g-pro-x-superlight-2", "name": "Logitech G PRO X SUPERLIGHT 2 Wireless Gaming Mouse", "brand": "Logitech", "cat": "pc", "price": 149.99},
    {"id": "logitech-g915-tkl", "name": "Logitech G915 TKL Wireless Mechanical Gaming Keyboard", "brand": "Logitech", "cat": "pc", "price": 199.99},
    {"id": "razer-deathadder-v3-pro", "name": "Razer DeathAdder V3 Pro Wireless Gaming Mouse", "brand": "Razer", "cat": "pc", "price": 149.99},
    {"id": "razer-blackwidow-v4-pro", "name": "Razer BlackWidow V4 Pro Mechanical Gaming Keyboard", "brand": "Razer", "cat": "pc", "price": 229.99},
    {"id": "steelseries-arctis-nova-pro-wireless", "name": "SteelSeries Arctis Nova Pro Wireless Headset", "brand": "SteelSeries", "cat": "pc", "price": 329.99},
    {"id": "steelseries-apex-pro-tkl-gen-3", "name": "SteelSeries Apex Pro TKL (Gen 3) Gaming Keyboard", "brand": "SteelSeries", "cat": "pc", "price": 199.99},
    {"id": "hyperx-cloud-iii-wireless", "name": "HyperX Cloud III Wireless Gaming Headset", "brand": "HyperX", "cat": "pc", "price": 149.99},
    {"id": "hyperx-pulsefire-haste-2", "name": "HyperX Pulsefire Haste 2 Wireless Gaming Mouse", "brand": "HyperX", "cat": "pc", "price": 79.99},
    {"id": "corsair-k70-rgb-pro", "name": "Corsair K70 RGB PRO Mechanical Gaming Keyboard", "brand": "Corsair", "cat": "pc", "price": 149.99},
    {"id": "corsair-hs80-rgb-wireless", "name": "Corsair HS80 RGB Wireless Gaming Headset", "brand": "Corsair", "cat": "pc", "price": 139.99},
    {"id": "lego-classic-large-creative-brick-box", "name": "LEGO Classic Large Creative Brick Box", "brand": "LEGO", "cat": "lego", "price": 34.99, "toy": true},
    {"id": "lego-technic-bugatti-bolide", "name": "LEGO Technic Bugatti Bolide", "brand": "LEGO", "cat": "lego", "price": 34.99, "toy": true, "was": 44.99, "deal": true},
    {"id": "lego-icons-bonsai-tree", "name": "LEGO Icons Bonsai Tree", "brand": "LEGO", "cat": "lego", "price": 39.99, "toy": true, "was": 44.99, "deal": true},
    {"id": "lego-star-wars-millennium-falcon", "name": "LEGO Star Wars Millennium Falcon", "brand": "LEGO", "cat": "lego", "price": 144.99, "toy": true},
    {"id": "little-tikes-cozy-coupe", "name": "Little Tikes Cozy Coupe", "brand": "Little Tikes", "cat": "outdoor", "price": 59.99, "toy": true, "was": 69.99, "deal": true},
    {"id": "nerf-elite-2-commander-rd-6", "name": "Nerf Elite 2.0 Commander RD-6 Blaster", "brand": "Nerf", "cat": "outdoor", "price": 14.99, "toy": true},
    {"id": "micro-mini-micro-deluxe", "name": "Mini Micro Deluxe Scooter", "brand": "Micro Scooters", "cat": "outdoor", "price": 109.99, "toy": true},
    {"id": "monopoly-classic", "name": "Monopoly Classic Board Game", "brand": "Hasbro", "cat": "toys", "price": 19.99, "toy": true, "was": 24.99, "deal": true},
    {"id": "hot-wheels-20-car-pack", "name": "Hot Wheels 20-Car Gift Pack", "brand": "Mattel", "cat": "toys", "price": 19.99, "toy": true},
    {"id": "squishmallows-original-12in", "name": "Squishmallows Original 12-inch Plush", "brand": "Squishmallows", "cat": "toys", "price": 19.99, "toy": true}
  ];

  var colors = {"PlayStation": "#15607f", "Xbox": "#4ea62f", "Nintendo": "#e60012", "PC": "#555", "Game Studios": "#000", "Sony": "#111", "Apple": "#666", "Samsung": "#1428a0", "Meta": "#0668e1", "Turtle Beach": "#e87722", "Logitech": "#00a3e0", "Razer": "#2fa51f", "SteelSeries": "#ff5200", "HyperX": "#d41f2d", "Corsair": "#222", "LEGO": "#e3000b", "Little Tikes": "#d62828", "Nerf": "#f77f00", "Micro Scooters": "#2a9d8f", "Hasbro": "#3a0ca3", "Mattel": "#c9184a", "Squishmallows": "#7b2cbf"};

  function gbp(n) { return "£" + n.toFixed(2); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Product photos for this demo. These are externally hosted image URLs; an internet
  // connection is needed for them to load. Replace with locally licensed images before
  // publishing the site commercially.
  var IMAGE_URLS = {
    "ps5-disc": "https://smarthomesounds.sirv.com/live-magento/catalog/product/p/l/playstation-5-slim-disc-edition-hero.jpg?canvas.color=ffffff&canvas.height=1900&canvas.width=1900&h=1900&profile=smarthome&q=80&w=1900",
    "ps5-pro": "https://cdn.awsli.com.br/2500x2500/2787/2787578/produto/379147133/console-sony-playstation-5-pro-ps5-1-qyoqawmpdc.jpg",
    "xbox-series-x-disc": "https://www.maxgaming.gg/bilder/artiklar/zoom/17600_1.jpg?m=1663147719",
    "xbox-series-s-512": "https://assets.xboxservices.com/assets/97/d3/97d3bf27-1a7d-4db6-85bc-929f2badf14e.png?n=389964_Buy-Box-0_857x676_01.png",
    "switch-2": "https://retromagaz.com/uploads/products/04/e2/site_fsl5shna6_1cc8c697.png",
    "mario-kart-world": "https://shamystores.com/cdn/shop/files/mario-kart-world-switch-2-new-167.jpg?v=1744192811",
    "donkey-kong-bananza": "https://www.spoofee.com/images/dealofday/original/1005341.jpg",
    "forza-horizon-6": "https://www.game.co.uk/images/imgzoom/37/37379369_xxl.jpg",
    "ea-sports-fc-26": "https://f.fcdn.app/imgs/d2e316/www.xuruguay.com.uy/xuruuy/d958/original/catalogo/0146337504920146337504921/1920-1200/ea-sports-fc-26-ps5-ea-sports-fc-26-ps5.jpg",
    "dualsense-white": "https://puntoscolombia.vtexassets.com/arquivos/ids/33197307/711719574293.jpg?v=639172231093470000",
    "sony-wh-1000xm6": "https://media.currys.biz/i/currysprod/M10282426_blue?%24l-large%24=&fmt=auto",
    "airpods-pro-3": "https://d225180wvb95st.cloudfront.net/1ec5fa92-607a-4cbc-98a6-49a57428f05c.jpeg",
    "iphone-17": "https://www.istore.co.za/media/catalog/product/cache/2241381b38f9c5524d34c4c939d65433/i/p/iphone_17_lavender_pdp_image_position_1__wwen.jpg",
    "galaxy-s26": "https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/resize-w%3A460/samsung/494743132/0/gyqwRtfETJ-h9eLzgVGVR-SamsungS26-494743132-i-1.jpg",
    "meta-quest-3s": "https://olcha.uz/image/700x700/products/cdn_1/supplier/stores/1/2025-01-10/S5ZpsNtgQezxTVjaSO2qKtbOZnuzf4uvE4dE9I2QGAhR4JwEbbruKcAW0pOH.jpg",
    "lego-star-wars-millennium-falcon": "https://images.thedirect.com/media/photos/1millenniumfalcon.png",
    "ps5-digital": "https://cdn.media.amplience.net/i/xcite/539674-02?fmt=auto&img404=default&qlt=75&w=2048",
    "xbox-series-x-digital": "https://gulfstore.com/cdn/shop/files/xbox-series-x-1tb-digital-edition-white-r1-japanese-version_1.webp?v=1758802209&width=1500",
    "switch-oled": "https://youget.pt/67929-large_default/console-nintendo-switch-oled-version-64gb-white.jpg",
    "switch-neon": "https://cf.shopee.co.th/file/338b1fbdba5aa4db5f3a4fcb4ab9b280",
    "pikmin-4-switch-2": "https://i5.walmartimages.ca/asr/3f6db3f2-916d-462e-9d7a-61f7f707a23b.48165035aaf30da9aa67439715832210.jpeg",
    "xbox-wireless-controller": "https://cynexmall.com/web/product/big/202503/c2152294b152e26bfdd95bdc2e51716c.jpg",
    "gta-vi-ps5": "https://www.flatpanelshd.com/pictures/gta6covers_large.jpg",
    "gta-vi-xbox": "https://www.flatpanelshd.com/pictures/gta6covers_large.jpg",
    "zelda-ocarina-of-time": "https://youre.outof.games/media/v2/uploads/6a/6c/6a6c7f9afd534ce68b9b34d84f5c83dc/ocarina-of-time-switch-2-edition-physical.webp",
    "playstation-portal": "https://c1-ebgames.eb-cdn.com.au/merchandising/images/packshots/f4a21fe9bc65453ba5cceb503e3a6197_Original.jpg",
    "pulse-elite": "https://store.sony.co.nz/dw/image/v2/ABBC_PRD/on/demandware.static/-/Sites-sony-master-catalog/default/dwc903d3fe/images/PS5ELITEWIRELESSHS/PS5ELITEWIRELESSHS.png?sh=442&sm=fit&sw=442",
    "switch-2-pro-controller": "https://www.proshop.at/Images/915x900/3359997_e002b9e5769a.png",
    "sony-wf-1000xm6": "https://www.sony.be/commerceapi/medias/Dutch-13-Colour-Variant-WF-1000XM6-2000x2000-Infographic.png?context=bWFzdGVyfHJvb3R8MTk2MjIzfGltYWdlL3BuZ3xhR1UwTDJnNU15OHhNRFUwTWpJMk9ESXhPVFF5TWk5RWRYUmphRjh4TTE5RGIyeHZkWElnVm1GeWFXRnVkRjlYUmkweE1EQXdXRTAyWHpJd01EQjRNakF3TUY5SmJtWnZaM0poY0docFl5NXdibWN8NjQ4Yzc1ZDJmZGMwMTY4MTMwZDYyNzYxMDFhYjRkMWFlZTdmOGQyM2QwMGEzY2E2Y2FlMjZhN2IwZjI1MDJlMg",
    "sony-ult-field-1": "https://s13emagst.akamaized.net/products/68970/68969903/images/res_018d67b55e268334dba9e5dc78c7ac16.jpg",
    "homepod-mini": "https://www.costco.com.mx/medias/sys_master/products/h2f/he7/116271988178974.jpg",
    "samsung-music-frame": "https://tiendamovil.com.py/shop/29156-thickbox_default/cuadro-samsung-music-frame-ls60d.jpg",
    "apple-watch-series-11": "https://static.fnac-static.com/multimedia/Images/PT/Comete/31629/CCP_IMG_ORIGINAL/442777.jpg",
    "apple-watch-se-3": "https://static.fnac-static.com/multimedia/Images/PT/Comete/31629/CCP_IMG_ORIGINAL/442777.jpg",
    "galaxy-watch-8": "https://staticg.sportskeeda.com/editor/2026/03/2c5dc-17744574233539-1920.jpg",
    "meta-quest-3": "https://images-na.ssl-images-amazon.com/images/I/61UGS3wMDbL.jpg",
    "lego-technic-bugatti-bolide": "https://images.biggeek.ru/4/originals/8770/20383-38742151_Hero5_Standard_Large-gpx.jpg",
    "hyperx-cloud-iii-wireless": "https://thumb.pccomponentes.com/w-530-530/articles/1099/10991162/1195-hyperx-cloud-iii-s-auriculares-gaming-inalambricos-pulsefire-haste-2-wireless-raton-gaming-26000dpi-877b9b62-60c6-4b43-99db-44cd8475454d.jpg",
    "hyperx-pulsefire-haste-2": "https://thumb.pccomponentes.com/w-530-530/articles/1099/10991162/1195-hyperx-cloud-iii-s-auriculares-gaming-inalambricos-pulsefire-haste-2-wireless-raton-gaming-26000dpi-877b9b62-60c6-4b43-99db-44cd8475454d.jpg",
    "ghost-of-yotei": "https://item-shopping.c.yimg.jp/i/n/game-paani_dlc0010",
    "turtle-beach-stealth-700-gen-3": "https://witsper.com/productwindow/700%20Gen%203/turtle-beach-700-gen-3-01-o750.jpg",
    "xbox-elite-series-2": "https://cdn.mos.cms.futurecdn.net/g4a4vNqnU7sUYwWCumJQwT-1280-80.jpg",
    "lego-icons-bonsai-tree": "https://www.mall.hr/i/92518711",
    "micro-mini-micro-deluxe": "https://welcomebaby.com.tr/cdn/shop/files/micro-mini-deluxe-3-tekerlekli-scooter-blue-66336.jpg?v=1750440854",
    "psn-gift-card-10": "https://pisces.bbystatic.com/image2/BestBuy_US/dam/CO-122328-pol-7cdf2df9-7b86-42ff-a670-8a3150c8c5a5.jpg",
    "psn-gift-card-25": "https://pisces.bbystatic.com/image2/BestBuy_US/dam/CO-122328-pol-7cdf2df9-7b86-42ff-a670-8a3150c8c5a5.jpg",
    "psn-gift-card-50": "https://pisces.bbystatic.com/image2/BestBuy_US/dam/CO-122328-pol-7cdf2df9-7b86-42ff-a670-8a3150c8c5a5.jpg",
    "xbox-gift-card-10": "https://pisces.bbystatic.com/image2/BestBuy_US/dam/CO-122328-pol-7cdf2df9-7b86-42ff-a670-8a3150c8c5a5.jpg",
    "xbox-gift-card-25": "https://pisces.bbystatic.com/image2/BestBuy_US/dam/CO-122328-pol-7cdf2df9-7b86-42ff-a670-8a3150c8c5a5.jpg",
    "xbox-gift-card-50": "https://pisces.bbystatic.com/image2/BestBuy_US/dam/CO-122328-pol-7cdf2df9-7b86-42ff-a670-8a3150c8c5a5.jpg",
    "nintendo-eshop-card-15": "https://pisces.bbystatic.com/image2/BestBuy_US/dam/CO-122328-pol-7cdf2df9-7b86-42ff-a670-8a3150c8c5a5.jpg",
    "nintendo-eshop-card-25": "https://pisces.bbystatic.com/image2/BestBuy_US/dam/CO-122328-pol-7cdf2df9-7b86-42ff-a670-8a3150c8c5a5.jpg",
    "logitech-g-pro-x-superlight-2": "https://www.tncstore.vn/media/product/250-9061-chuot-logitech-g-pro-x-superlight-2-wireless-12.jpg",
    "logitech-g915-tkl": "https://www.singular.com.cy/images/detailed/453/image_5099206088849_01.jpg",
    "razer-deathadder-v3-pro": "https://assets3.razerzone.com/CE1Pv74mPQi-bb6OpGGh0qwckDQ%3D/500x500/https%3A%2F%2Fmedias-p1.phoenix.razer.com%2Fsys-master-phoenix-images-container%2Fh26%2Fh29%2F9729772224542%2Fdav3pro-hyperpolling-smooth-touch-500x500.png",
    "razer-blackwidow-v4-pro": "https://media.ldlc.com/r1600/ld/products/00/06/03/20/LD0006032061.jpg",
    "steelseries-arctis-nova-pro-wireless": "https://cdn.grupoelcorteingles.es/SGFM/dctm/MEDIA03/202211/21/00128655610625____2__1200x1200.jpg",
    "steelseries-apex-pro-tkl-gen-3": "https://img.danawa.com/prod_img/500000/198/625/img/67625198_1.jpg?_v=20250331084057&shrink=360%3A360",
    "corsair-k70-rgb-pro": "https://www.pbtech.co.nz/imgprod/K/E/KEYCOR9109410.jpg?h=3263968892",
    "corsair-hs80-rgb-wireless": "https://cdn.tanguay.ca/images/products/1920px/0849237.jpg",
    "lego-classic-large-creative-brick-box": "https://smartkidsplanet.com/cdn/shop/products/91SXHJRqWqL._AC_SL1500_1800x1800.jpg?v=1734071697",
    "little-tikes-cozy-coupe": "https://image.smythstoys.com/zoom/249265_1.webp",
    "monopoly-classic": "https://www.therange.co.uk/media/1/5/1750843085_11_3862.jpg",
    "hot-wheels-20-car-pack": "https://images-cdn.ubuy.co.in/650dbb74eca0e70b99015a6d-hot-wheels-20-car-gift-pack-styles-may.jpg",
    "squishmallows-original-12in": "https://c1-ebgames.eb-cdn.com.au/merchandising/images/packshots/da7fee86459c4051af4be1c0fd37060e_Large.jpg"
  };

  function img(p) { return p.img || IMAGE_URLS[p.id] || IMG_DIR + p.id + IMG_EXT; }

  // Generic illustrated icon used until a real photo exists (chosen from the product name; override with "icon": "mouse" etc.)
  var ICONS = {"controller": "<path d=\"M30 36h40c9 0 15 7 17 17l4 18c1 7-4 11-10 9-5-2-8-7-11-12H30c-3 5-6 10-11 12-6 2-11-2-10-9l4-18c2-10 8-17 17-17z\"/><path d=\"M32 47v12M26 53h12\"/><circle cx=\"66\" cy=\"48\" r=\"2.5\" fill=\"currentColor\"/><circle cx=\"73\" cy=\"55\" r=\"2.5\" fill=\"currentColor\"/>", "handheld": "<rect x=\"8\" y=\"30\" width=\"84\" height=\"42\" rx=\"14\"/><rect x=\"30\" y=\"37\" width=\"40\" height=\"28\" rx=\"3\"/><circle cx=\"19\" cy=\"46\" r=\"4\"/><circle cx=\"81\" cy=\"58\" r=\"4\"/>", "headset": "<path d=\"M20 60V50a30 30 0 0 1 60 0v10\"/><rect x=\"12\" y=\"56\" width=\"16\" height=\"28\" rx=\"6\"/><rect x=\"72\" y=\"56\" width=\"16\" height=\"28\" rx=\"6\"/>", "earbuds": "<ellipse cx=\"36\" cy=\"38\" rx=\"11\" ry=\"14\"/><path d=\"M36 52v26\"/><ellipse cx=\"64\" cy=\"38\" rx=\"11\" ry=\"14\"/><path d=\"M64 52v26\"/>", "mouse": "<rect x=\"30\" y=\"12\" width=\"40\" height=\"76\" rx=\"20\"/><path d=\"M30 42h40M50 12v30\"/><rect x=\"47\" y=\"22\" width=\"6\" height=\"12\" rx=\"3\"/>", "keyboard": "<rect x=\"8\" y=\"28\" width=\"84\" height=\"46\" rx=\"6\"/><path d=\"M20 40h2M30 40h2M40 40h2M50 40h2M60 40h2M70 40h2M80 40h2M20 51h2M30 51h2M40 51h2M50 51h2M60 51h2M70 51h2M80 51h2M26 62h48\" stroke-width=\"5\"/>", "phone": "<rect x=\"30\" y=\"8\" width=\"40\" height=\"84\" rx=\"9\"/><path d=\"M44 17h12\"/><circle cx=\"50\" cy=\"82\" r=\"3\" fill=\"currentColor\"/>", "speaker": "<rect x=\"30\" y=\"10\" width=\"40\" height=\"80\" rx=\"12\"/><circle cx=\"50\" cy=\"34\" r=\"7\"/><circle cx=\"50\" cy=\"64\" r=\"14\"/>", "watch": "<rect x=\"28\" y=\"28\" width=\"44\" height=\"44\" rx=\"12\"/><path d=\"M38 28l3-16h18l3 16M38 72l3 16h18l3-16\"/><path d=\"M50 40v10l7 5\"/>", "vr": "<rect x=\"10\" y=\"32\" width=\"80\" height=\"38\" rx=\"14\"/><path d=\"M38 70c0-7 5-9 12-9s12 2 12 9\"/><path d=\"M10 48H5M90 48h5\"/>", "giftcard": "<rect x=\"10\" y=\"24\" width=\"80\" height=\"52\" rx=\"8\"/><path d=\"M10 40h80\"/><rect x=\"20\" y=\"54\" width=\"26\" height=\"9\" rx=\"3\"/>", "gamecase": "<rect x=\"24\" y=\"8\" width=\"52\" height=\"84\" rx=\"5\"/><path d=\"M24 22h52\"/><circle cx=\"50\" cy=\"56\" r=\"14\"/><path d=\"M46 49l12 7-12 7z\" fill=\"currentColor\"/>", "console": "<rect x=\"34\" y=\"8\" width=\"32\" height=\"84\" rx=\"8\"/><path d=\"M42 20h16M42 28h16\"/><circle cx=\"50\" cy=\"78\" r=\"3\" fill=\"currentColor\"/>", "brick": "<rect x=\"12\" y=\"44\" width=\"76\" height=\"40\" rx=\"4\"/><rect x=\"20\" y=\"28\" width=\"16\" height=\"16\" rx=\"3\"/><rect x=\"42\" y=\"28\" width=\"16\" height=\"16\" rx=\"3\"/><rect x=\"64\" y=\"28\" width=\"16\" height=\"16\" rx=\"3\"/>", "car": "<path d=\"M10 64V52l10-14h46l14 14v12z\"/><path d=\"M34 38l-4 14h38l-8-14\"/><circle cx=\"28\" cy=\"68\" r=\"9\"/><circle cx=\"72\" cy=\"68\" r=\"9\"/>", "blaster": "<path d=\"M8 38h54l8-10h20v24H68l-5 8H46l-3 16H31l3-16H8z\"/><path d=\"M70 40v8\"/>", "scooter": "<circle cx=\"22\" cy=\"76\" r=\"10\"/><circle cx=\"80\" cy=\"76\" r=\"10\"/><path d=\"M22 76h58M74 76L64 18H80M52 18h28\"/>", "boardgame": "<rect x=\"12\" y=\"12\" width=\"76\" height=\"76\" rx=\"6\"/><path d=\"M12 38h76M12 62h76M38 12v76M62 12v76\"/><circle cx=\"25\" cy=\"25\" r=\"4\" fill=\"currentColor\"/><circle cx=\"75\" cy=\"75\" r=\"4\" fill=\"currentColor\"/>", "plush": "<path d=\"M50 14c24 0 38 16 38 36S74 86 50 86 12 70 12 50 26 14 50 14z\"/><circle cx=\"37\" cy=\"46\" r=\"3.5\" fill=\"currentColor\"/><circle cx=\"63\" cy=\"46\" r=\"3.5\" fill=\"currentColor\"/><path d=\"M43 58q7 7 14 0\"/>", "box": "<path d=\"M12 30l38-18 38 18v40L50 88 12 70z\"/><path d=\"M12 30l38 18 38-18M50 48v40\"/>"};
  function iconType(p) {
    if (p.icon && ICONS[p.icon]) return p.icon;
    var n = p.name.toLowerCase();
    if (/gift card/.test(n)) return "giftcard";
    if (/quest/.test(n)) return "vr";
    if (/portal/.test(n)) return "handheld";
    if (/controller/.test(n)) return "controller";
    if (/earbuds|airpods/.test(n)) return "earbuds";
    if (/headset|headphones|pulse|arctis/.test(n)) return "headset";
    if (/mouse/.test(n)) return "mouse";
    if (/keyboard/.test(n)) return "keyboard";
    if (/iphone|galaxy s\d/.test(n)) return "phone";
    if (/speaker|homepod|music frame|soundbar/.test(n)) return "speaker";
    if (/watch/.test(n)) return "watch";
    if (/lego/.test(n)) return "brick";
    if (/coupe|hot wheels/.test(n)) return "car";
    if (/nerf|blaster/.test(n)) return "blaster";
    if (/scooter/.test(n)) return "scooter";
    if (/monopoly|board game/.test(n)) return "boardgame";
    if (/plush|squishmallow/.test(n)) return "plush";
    if (p.cat === "games") return "gamecase";
    if (p.cat === "consoles") return "console";
    return "box";
  }
  function icon(p) {
    return '<svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[iconType(p)] + '</svg>';
  }
  function byId(id) { return products.filter(function (p) { return p.id === id; })[0]; }

  // One product card. Shows the photo if the file exists, otherwise a brand-coloured tile.
  function card(p) {
    return '<article class="card">' +
      '<a class="tile" href="#" style="--c:' + (colors[p.brand] || "#000") + '" aria-label="' + esc(p.name) + '">' +
        '<img src="' + esc(img(p)) + '" alt="" loading="lazy" onload="this.parentNode.classList.add(\'has-img\')" onerror="this.remove()">' +
        '<span class="ph">' + icon(p) + '<small>' + esc(p.brand) + '</small></span></a>' +
      '<div class="name">' + esc(p.name) + '</div>' +
      '<div class="meta"><span>' + esc(p.brand) + '</span><b>' + gbp(p.price) + (p.was ? ' <s>' + gbp(p.was) + '</s>' : '') + '</b></div>' +
      '<button class="add" data-id="' + esc(p.id) + '">Add to basket</button>' +
    '</article>';
  }

  return { products: products, colors: colors, gbp: gbp, esc: esc, img: img, icon: icon, byId: byId, card: card };
})();
