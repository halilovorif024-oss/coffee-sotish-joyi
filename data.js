/* Coffee Cup — menyu ma'lumotlari (portfolio demo) */
window.COFFEE_MENU = [
  { id: 'espresso', name: 'Espresso', category: 'classic', price: 18000, size: '30 ml', tone: 'art-espresso', desc: 'Qalin, boy ta\'m va qaymoqli ko\'pik — qahvaning eng sof ko\'rinishi.', badge: '' },
  { id: 'americano', name: 'Americano', category: 'classic', price: 20000, size: '180 ml', tone: 'art-espresso', desc: 'Ikki shot espresso va issiq suv: silliq, kam kislotali klassika.', badge: '' },
  { id: 'cappuccino', name: 'Cappuccino', category: 'classic', price: 24000, size: '180 ml', tone: 'art-cappuccino', desc: 'Espresso, issiq sut va havo ko\'pikining muvozanatli uyg\'unligi.', badge: '' },
  { id: 'flat-white', name: 'Flat White', category: 'classic', price: 26000, size: '160 ml', tone: 'art-latte', desc: 'Qalin sut mikroko\'pigi va ikki shot espresso — Avstraliya uslubi.', badge: '' },
  { id: 'caramel-latte', name: 'Caramel Latte', category: 'classic', price: 28000, size: '250 ml', tone: 'art-latte', desc: 'Yumshoq sut, karamel siropi va latte-art bilan bezatilgan finjon.', badge: '' },

  { id: 'honey-cinnamon', name: 'Asal & Dolchin', category: 'signature', price: 32000, size: '240 ml', tone: 'art-honey', desc: 'Tabiiy asal, dolchin va ikki shot espresso — qishning eng iliqlik bera oladigan ta\'mi.', badge: 'Yangi' },
  { id: 'pistachio-cream', name: 'Pista Cream', category: 'signature', price: 34000, size: '240 ml', tone: 'art-pistachio', desc: 'Pista kremi va qovurilgan pista donachalari bilan nozik desert-qahva.', badge: 'Eng sevimli' },
  { id: 'salted-mocha', name: 'Salted Mocha', category: 'signature', price: 33000, size: '250 ml', tone: 'art-espresso', desc: 'Qora shokolad, bir chimdik dengiz tuzi va qaymoq — shirin-boy uyg\'unlik.', badge: '' },
  { id: 'orange-espresso', name: 'Apelsin Espresso', category: 'signature', price: 31000, size: '200 ml', tone: 'art-honey', desc: 'Espresso ustida apelsin qobig\'i va tsitrus aroma bilan yorqin ta\'m.', badge: 'Yangi' },

  { id: 'cold-brew', name: 'Cold Brew', category: 'cold', price: 29000, size: '300 ml', tone: 'art-cold', desc: '18 soat sovuq ekstraksiya — kam kislotali, silliq va tetiklantiruvchi.', badge: '' },
  { id: 'iced-latte', name: 'Iced Latte', category: 'cold', price: 27000, size: '300 ml', tone: 'art-cold', desc: 'Muz, sut va espresso — yozning eng sodda tetiklantirgichi.', badge: '' },
  { id: 'iced-caramel', name: 'Iced Caramel', category: 'cold', price: 31000, size: '320 ml', tone: 'art-cold', desc: 'Muzli karamel latte va ustida qaymoq qatlami.', badge: 'Eng sevimli' },

  { id: 'matcha-latte', name: 'Matcha Latte', category: 'tea', price: 30000, size: '240 ml', tone: 'art-pistachio', desc: 'Yapon yashil choyi kukuni va sut — tinch energiya manbai.', badge: '' },
  { id: 'chai-latte', name: 'Masala Chai', category: 'tea', price: 26000, size: '240 ml', tone: 'art-honey', desc: 'Dolchin, kardamon, zanjabil va sut bilan pishirilgan hind choyi.', badge: '' },

  { id: 'tiramisu', name: 'Tiramisu', category: 'dessert', price: 35000, size: '120 g', tone: 'art-cappuccino', desc: 'Espressoga namlangan biskvit va maskarpone kremi — klassik desert.', badge: 'Eng sevimli' },
  { id: 'cheesecake', name: 'Basque Cheesecake', category: 'dessert', price: 38000, size: '130 g', tone: 'art-latte', desc: 'Qovurilgan yuza va yumshoq ichki qism bilan ispancha pishloqli kek.', badge: 'Yangi' }
];

window.COFFEE_CATEGORIES = [
  { id: 'all', label: 'Barchasi' },
  { id: 'classic', label: 'Klassika' },
  { id: 'signature', label: 'Imzo ichimliklar' },
  { id: 'cold', label: 'Sovuq ichimliklar' },
  { id: 'tea', label: 'Choy' },
  { id: 'dessert', label: 'Desertlar' }
];

window.COFFEE_REVIEWS = [
  { name: 'Madina A.', rating: 5, text: 'Asal va dolchinli qahvasi qishda juda o\'rinli ekan. Barista ta\'mni tushuntirib berdi, muhit tinch.' },
  { name: 'Sardor R.', rating: 5, text: 'Cold Brew ni haftada ikki marta kelib ichaman. Donasi doim yangi, xizmat tez.' },
  { name: 'Nilufar K.', rating: 5, text: 'Tiramisu bilan cappuccino — eng yaxshi juftlik. Stollar toza, Wi-Fi barqaror.' },
  { name: 'Jasur T.', rating: 4, text: 'Pista Cream shirinroq, lekin o\'ziga xos. Qovurish jarayonini ko\'rish qiziqarli bo\'ldi.' }
];
