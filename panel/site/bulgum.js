bulgu(async () => {
  const gunler = (await yukle("sehir")).gunler;
  const gecis = (await yukle("istasyon_gunluk")).M2.Taksim;
  const enYuksek = Math.max(...gecis);
  const enCok = gecis.indexOf(enYuksek);

  return {
    baslik: "Taksim'in en kalabalık günü",
    metin: [
      `İncelenen dönemde Taksim istasyonunun en kalabalık günü ${tarih(gunler[enCok].gun)}. O gün ${sayi(enYuksek)} geçiş yapılmış.`,
      `Grafik, ${tarih(gunler[0].gun)} ile ${tarih(gunler[gunler.length - 1].gun)} arasındaki günlük geçişleri gösteriyor. En yüksek geçişin görüldüğü gün turuncuyla işaretli.`,
    ],
    cubuk: {
      etiketler: gunler.map(g => tarih(g.gun)),
      veri: gecis,
      birim: "geçiş",
      renk: gecis.map(n =>
        n === enYuksek ? RENK.karayolu : "#c3cbe0"
      ),
      aciklama: [
        ["En kalabalık gün", RENK.karayolu],
        ["Diğer günler", "#c3cbe0"],
      ],
    },
    not: "Ocak-Mart 2024, Taksim istasyonu turnike geçişleri.",
  };
});