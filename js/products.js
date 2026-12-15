// Products. Format per line: imageFileName | Product name | price (₹) | category
// Categories: mobiles, laptops, gadgets, appliances, furniture, fashion
// Image file must be in the images folder, e.g. "iphne_16" means images/iphne_16.jpg
const RAW = `
iphne_16|iPhone 16|79900|mobiles
iqoo_15|iQOO 15 5G|59999|mobiles
moto_edge_60_fusion|Motorola Edge 60 Fusion|22999|mobiles
oneplus_15|OnePlus 15|72999|mobiles
oppo_15|OPPO 15 5G|49999|mobiles
oppo_find_x9_ultra|OPPO Find X9 Ultra|109999|mobiles
oppo_reno_14|OPPO Reno14 5G|37999|mobiles
pixel_10_pro|Google Pixel 10 Pro XL|124999|mobiles
pixel_9_pro|Google Pixel 9 Pro|89999|mobiles
realme_16_pro|realme 16 Pro 5G|27999|mobiles
redmi|Redmi 5G|19999|mobiles
samsung_s24|Samsung Galaxy S24 Ultra|104999|mobiles
samsung_s24_eACVFfF|Samsung Galaxy S24+|79999|mobiles
vivo_t4_r|vivo T4R 5G|19499|mobiles
vivo_v40_e|vivo V40e|28999|mobiles
vivo_x300_pro|vivo X300 Pro|99999|mobiles
ASus|ASUS Zenbook 14|74990|laptops
asus_rog|ASUS ROG Strix Gaming|139990|laptops
dell|Dell Inspiron 15|56990|laptops
hp|HP Laptop 15|52990|laptops
Hp_envy|HP Envy x360|84990|laptops
legion|Lenovo Legion Gaming|129990|laptops
lenovo|Lenovo IdeaPad Slim 5|61990|laptops
mac|Apple MacBook Air|114900|laptops
Microsoft|Microsoft Surface Laptop|99990|laptops
victus|HP Victus Gaming|79990|laptops
windows|Surface Laptop Go|64990|laptops
airpods|Wireless Earbuds with Case|2499|gadgets
Jbl_headphone|JBL Tune Wireless Headphones|4499|gadgets
neckband|Bluetooth Neckband|1799|gadgets
speaker|Portable Bluetooth Speaker|2999|gadgets
mic|Studio USB Microphone|6499|gadgets
smart_watch|Round Dial Smartwatch|3999|gadgets
charger|25W Fast Charger with Cable|1299|gadgets
power_bank|20000mAh Power Bank|2799|gadgets
pendrive|Sony 64GB USB Pen Drive|799|gadgets
keybord|Full-size Wired Keyboard|999|gadgets
mouse|Wireless Mouse|699|gadgets
cctv|Dome CCTV Camera|2499|gadgets
projector|HD Home Projector|8999|gadgets
ac|1.5 Ton Split AC|38990|appliances
dishwasher|14-place Dishwasher|42990|appliances
fan|Ceiling Fan|2599|appliances
tower_fan|Tower Fan|3999|appliances
fridge|Double-door Refrigerator|28990|appliances
heater|Room Heater|3499|appliances
iron_box|Steam Iron|2299|appliances
vaccum|Cordless Wet-Dry Vacuum|12999|appliances
washing_machine|Front-load Washing Machine|31990|appliances
tv|43-inch LED TV|24999|appliances
bed|Upholstered King Bed|38999|furniture
dinning_table|6-seater Dining Set|29999|furniture
drawer|Chest of Drawers|8999|furniture
rolling_chair|Ergonomic Office Chair|5499|furniture
sofa.1|3-seater Velvet Sofa|32999|furniture
sofa|Accent Armchair|12999|furniture
stool|Solid Wood Side Table|3499|furniture
tv_unit|TV Unit with Shelves|15999|furniture
wardrobe|3-door Wardrobe|27999|furniture
wooden_chair|Wooden Dining Chair|2499|furniture
dress1|Maroon Shirt and White Trousers Set|2499|fashion
dress2|Sky Stripe Shirt Set|2299|fashion
dress_3|Cream Polo and Brown Trousers|2699|fashion
dress_4|Pinstripe Polo and Denim|2799|fashion
dress_5|Sage Polo and White Trousers|2599|fashion
dress_6|Teal Colour-block Polo|1299|fashion
dress_7|Green Stripe Polo|1199|fashion
dress_8|Maroon Collar T-shirt|999|fashion
dress9|Cream Knit Polo|1399|fashion
dress10|Black Ribbed Polo|1199|fashion
`;

// Builds IM (image paths) and P (product list) from RAW above
const IM = {};
const P = RAW.trim().split('\n').map((line, i) => {
  const [img, name, price, cat] = line.split('|');
  const off = [8, 12, 15, 18, 20, 25, 30][i % 7];       // discount %
  const p = +price;
  IM[img] = 'images/' + img + '.jpg';
  return {
    id: i + 1,
    img, name, price: p,
    old: Math.round(p / (1 - off / 100) / 10) * 10,     // original price
    off, cat,
    rating: (3.9 + ((i * 7) % 9) / 10).toFixed(1),      // 3.9 to 4.7
    rv: 40 + (i * 373) % 2300                           // review count
  };
});