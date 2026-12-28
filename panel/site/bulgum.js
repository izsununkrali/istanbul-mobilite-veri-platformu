bulgu(async () => {
  const gunler = (await yukle("sehir")).gunler;
  const gecis = (await yukle("istasyon_gunluk")).M2.Taksim;

  const hedef = gunler.findIndex(g => g.gun === "2024-03-08");

  const normal = gecis.filter((n, i) =>
    gunler[i].ad === "Cuma" &&
    !gunler[i].ozel &&
    i !== hedef
  );

  const olagan = ortalama(normal);
  const dusus = (1 - gecis[hedef] / olagan) * 100;

  const cumalar = gunler
    .map((g, i) => ({ ...g, gecis: gecis[i] }))
    .filter(g => g.ad === "Cuma" && !g.ozel);

  return {
    baslik: "8 Mart’ta Taksim geçişleri düştü",
    metin: [
      `Taksim metro istasyonunda diğer olağan cuma günlerinde ortalama ${sayi(olagan)} geçiş yapıldı. ${tarih(gunler[hedef].gun)} günü ise bu sayı ${sayi(gecis[hedef])} oldu.`,
      `Dünya Kadınlar Günü'ndeki geçiş sayısı, diğer olağan cuma günlerinin ortalamasından yüzde ${sayi(dusus, 1)} daha düşük kaldı. Metro İstanbul'un duyurusuna göre istasyon o gün Valilik kararıyla saat 14.00'te kapatıldı. Bu kısıtlama düşüşü açıklayan önemli bir etkendir.`,
    ],
    cubuk: {
      etiketler: cumalar.map(g => tarih(g.gun)),
      veri: cumalar.map(g => g.gecis),
      birim: "geçiş",
      renk: cumalar.map(g =>
        g.gun === "2024-03-08"
          ? RENK.karayolu
          : "#c3cbe0"
      ),
      aciklama: [
        ["8 Mart", RENK.karayolu],
        ["Diğer olağan cumalar", "#c3cbe0"],
      ],
    },
    not: "Ocak-Mart 2024, M2 Taksim istasyonu turnike geçişleri. Yarıyıl tatili ve Ramazan hariç. Kaynak: Metro İstanbul, 8 Mart 2024. https://www.metro.istanbul/duyuru/detay/valilik-karari-ile-isletmeye-kapatilacak-istasyon-070324",
  };
});
