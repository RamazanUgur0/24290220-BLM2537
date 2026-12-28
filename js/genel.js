/*Her sayfada olacaklar başlangıç */
function rotalariGetir() {
   const veri = localStorage.getItem("rotalar");

   if (veri === null) {
      return [];
   }

   return JSON.parse(veri);
}

function rotalariKaydet(rotalar) {
   localStorage.setItem("rotalar", JSON.stringify(rotalar));
}

const kategoriIsimleri = {
   dogalGuzellikler: "Doğal Güzellikler",
   tarihiYerler: "Tarihi ve Kültürel Yerler",
   yemek: "Yeme-İçme",
   eglence: "Eğlence ve Etkinlikler",
   muzeSanat: "Müze ve Sanat",
   alisveris: "Alışveriş ve Çarşılar",
   sporAktivite: "Açık Hava Aktiviteleri"
};

function tabloOlustur(basliklar, satirlar) {
   const tablo = document.createElement("table");
   const thead = document.createElement("thead");
   const baslikSatiri = document.createElement("tr");

   for (const baslik of basliklar) {
      const th = document.createElement("th");
      th.textContent = baslik;
      baslikSatiri.appendChild(th);
   }

   thead.appendChild(baslikSatiri);
   tablo.appendChild(thead);

   const tbody = document.createElement("tbody");

   for (const hucreler of satirlar) {
      const tr = document.createElement("tr");

      for (const metin of hucreler) {
         const td = document.createElement("td");
         td.textContent = metin;
         tr.appendChild(td);
      }

      tbody.appendChild(tr);
   }

   tablo.appendChild(tbody);

   return tablo;
}

function rotaTablosuOlustur(rota) {
   const satirlar = rota.durakBilgileri.map(function(durak){
      return [durak.saat, durak.etkinlik, kategoriIsimleri[durak.kategori]];
   });

   return tabloOlustur(["Saat", "Etkinlik", "Kategori"], satirlar);
}

function sehirAdiniGetir(sehir) {
   return sehirVerileri[sehir] ? sehirVerileri[sehir].ad : sehir;
}

function rotaKartiOlustur(rota){
   const kart = document.createElement("div");
   kart.className = "rota-karti";
   const baslik = rota.planBaslik;

   const sehir = sehirAdiniGetir(rota.sehir);
   const ustMetin = document.createElement("h3");
   ustMetin.textContent = `${baslik} / ${sehir}`;
   const aciklama = document.createElement("p");
   aciklama.textContent = rota.aciklama;

   const rotaIslemleri = document.createElement("div");
   rotaIslemleri.className = "rota-islemleri";

   const begenButon = document.createElement("button");
   begenButon.type = "button";
   begenButon.className = "begen-butonu";
   const begen = document.createElement("img");
   begen.className = "begen";
   begen.src = rota.begenildi ? "img/begenTrue.svg" : "img/begenFalse.svg";
   begen.alt = rota.begenildi ? "Beğenildi" : "Beğenilmedi";

   const begenmeSayisi = document.createElement("p");
   begenmeSayisi.className = "begeni-sayisi";
   begenmeSayisi.textContent = rota.begenmeSayisi;

   const kaydetButon = document.createElement("button");
   kaydetButon.type = "button";
   kaydetButon.className = "kaydet-butonu";
   const kaydet = document.createElement("img");
   kaydet.className = "kaydet";
   kaydet.src = rota.kaydedildi ? "img/kaydetTrue.svg" : "img/kaydetFalse.svg";
   kaydet.alt = rota.kaydedildi ? "Kaydedildi" : "Kaydedilmedi";

   begenButon.addEventListener("click", function(){
      rotaBegen(rota.id);
   });

   kaydetButon.addEventListener("click", function(){
      rotaKaydet(rota.id);
   });

   kart.appendChild(ustMetin);
   kart.appendChild(rotaTablosuOlustur(rota));
   kart.appendChild(aciklama);
   
   begenButon.appendChild(begen);
   begenButon.appendChild(begenmeSayisi);
   rotaIslemleri.appendChild(begenButon);
   kaydetButon.appendChild(kaydet);
   rotaIslemleri.appendChild(kaydetButon);
   kart.appendChild(rotaIslemleri);

   return kart;
}

function rotaListesiDoldur(liste, rotalar, profil = false){
   if (!liste) return;

   liste.innerHTML = "";

   if (rotalar.length === 0){
      liste.textContent = "Henüz rota yok.";
      return;
   }

   for (let i = 0; i < rotalar.length; i++) {
      const rota = rotalar[i];
      const kart = rotaKartiOlustur(rota);

      if(profil === true){
         const silButon = document.createElement("button");
         silButon.className = "dikkat";
         silButon.type = "button";
         silButon.textContent = "Rotayı Sil";

         const duzenleButon = document.createElement("button");
         duzenleButon.type = "button";
         duzenleButon.textContent = "Rotayı Düzenle";
         duzenleButon.className = "yanbos";

         silButon.addEventListener("click", function(){
            const onay = confirm("Bu rotayı silmek istediğinize emin misiniz?");

            if (!onay) {
               return;
            }
            rotaSil(rota.id);
         });

         duzenleButon.addEventListener("click", function(){
            window.location.href = `sizlerdenGelenler.html?duzenle=${rota.id}#plan-olustur`;
         });

         kart.appendChild(duzenleButon);
         kart.appendChild(silButon);
      }

      liste.appendChild(kart);
   }
}

function rotalariGoster(){
   const liste = document.getElementById("rota-karti");

   if (!liste) return;

   const rotalar = rotalariGetir();
   const profil = document.getElementById("paylasilan-rotalar") !== null;
   rotaListesiDoldur(liste, rotalar, profil);

   profilIstatistikleriGoster(rotalar);

   const kayitliListe = document.getElementById("kayitli-rota-karti");

   if (kayitliListe) {
      const kayitliRotalar = rotalar.filter(function(rota){
         return rota.kaydedildi === true;
      });
      rotaListesiDoldur(kayitliListe, kayitliRotalar);
   }
}

function rotayiBul(rotalar, id) {
   return rotalar.find(function(rota){
      return rota.id === id;
   });
}

function rotaSil(id){
   const kalanRotalar = rotalariGetir().filter(function(rota){
      return rota.id !== id;
   });

   rotalariKaydet(kalanRotalar);
   rotalariGoster();
}

function rotaBegen(id){
   const rotalar = rotalariGetir();
   const rota = rotayiBul(rotalar, id);

   if (rota) {
      if (rota.begenildi){
         rota.begenildi = false;
         if (rota.begenmeSayisi > 0){
            rota.begenmeSayisi--;
         }
      }
      else{
         rota.begenildi = true;
         rota.begenmeSayisi++;
      }
   }

   rotalariKaydet(rotalar);
   rotalariGoster();
}

function rotaKaydet(id){
   const rotalar = rotalariGetir();
   const rota = rotayiBul(rotalar, id);

   if (rota) {
      rota.kaydedildi = !rota.kaydedildi;
   }

   rotalariKaydet(rotalar);
   rotalariGoster();
}

function enCokGecenSehirler(rotalar) {
   if (rotalar.length === 0) return "Henüz yok";

   const sayilar = {};

   for (const rota of rotalar) {
      sayilar[rota.sehir] = (sayilar[rota.sehir] || 0) + 1;
   }

   const enYuksekSayi = Math.max(...Object.values(sayilar));

   const sehirler = Object.keys(sayilar).filter(function(sehir){
      return sayilar[sehir] === enYuksekSayi;
   });

   return sehirler.map(function(sehir){
      return sehirAdiniGetir(sehir);
   }).join(" / ");
}

function profilIstatistikleriGoster(rotalar){
   const paylasilanSayac = document.getElementById("paylasilanRotaSayisi");
   const begenilenSayac = document.getElementById("begenilenRotaSayisi");
   const kaydedilenSayac = document.getElementById("kaydedilenRotaSayisi");

   const begenilenRotalar = rotalar.filter(function(rota){
      return rota.begenildi === true;
   })
   const kaydedilenRotalar = rotalar.filter(function(rota){
      return rota.kaydedildi === true;
   })

   if (paylasilanSayac) paylasilanSayac.textContent = rotalar.length;
   if (begenilenSayac) begenilenSayac.textContent = begenilenRotalar.length;
   if (kaydedilenSayac) kaydedilenSayac.textContent = kaydedilenRotalar.length;

   const bulunulanSehirler = document.getElementById("bulunulanSehirler");
   const favSehir = document.getElementById("favSehir");
   const gitmekIstenenSehir = document.getElementById("gitmekIstenenSehir");

   if (bulunulanSehirler) bulunulanSehirler.textContent = enCokGecenSehirler(rotalar);
   if (favSehir) favSehir.textContent = enCokGecenSehirler(begenilenRotalar);
   if (gitmekIstenenSehir) gitmekIstenenSehir.textContent = enCokGecenSehirler(kaydedilenRotalar);
}
/*Her sayfada olacaklar bitiş */

/*sehirler.html başlangıç */
const populerSehirler = ["ankara", "antalya", "istanbul", "izmir"];
let sehirVerileri = {};

async function sehirVerileriniGetir() {
   const kayitliVeri = localStorage.getItem("sehirVerileri");

   if (kayitliVeri !== null) {
      return JSON.parse(kayitliVeri);
   }

   const cevap = await fetch("js/sehirler.json");
   const veri = await cevap.json();

   localStorage.setItem("sehirVerileri", JSON.stringify(veri));

   return veri;
}

function bolgeSeciminiDoldur() {
   const bolgeSecimi = document.getElementById("bolgeSecimi");
   const bolgeler = [];

   for (const anahtar in sehirVerileri) {
      const bolge = sehirVerileri[anahtar].bolge;

      if (!bolgeler.includes(bolge)) {
         bolgeler.push(bolge);
      }
   }

   bolgeler.sort(function(a, b){
      return a.localeCompare(b, "tr");
   });

   for (const bolge of bolgeler) {
      const secenek = document.createElement("option");
      secenek.value = bolge;
      secenek.textContent = bolge;
      bolgeSecimi.appendChild(secenek);
   }
}

function sehirSeciminiDoldur(secilenBolge, sehirSecimi = document.getElementById("sehirSecimi")) {
   sehirSecimi.innerHTML = `<option value="" disabled selected>Şehir seç</option>`;

   const anahtarlar = Object.keys(sehirVerileri).filter(function(anahtar){
      return secilenBolge === "" || sehirVerileri[anahtar].bolge === secilenBolge;
   });

   anahtarlar.sort(function(a, b){
      const aPopuler = populerSehirler.includes(a);
      const bPopuler = populerSehirler.includes(b);

      if (aPopuler && !bPopuler) return -1;
      if (!aPopuler && bPopuler) return 1;

      return sehirVerileri[a].ad.localeCompare(sehirVerileri[b].ad, "tr");
   });

   for (const anahtar of anahtarlar) {
      const secenek = document.createElement("option");
      secenek.value = anahtar;
      secenek.textContent = sehirVerileri[anahtar].ad;
      sehirSecimi.appendChild(secenek);
   }
}

function secilenKategorileriGetir() {
   const secilenler = [];
   const kutular = document.querySelectorAll(".checkbox-wrapper .check");

   for (const kutu of kutular) {
      if (kutu.checked) {
         secilenler.push(kutu.value);
      }
   }

   return secilenler;
}

function yerAramaKutusunuAyarla() {
   const sehir = document.getElementById("sehirSecimi").value;
   const aramaKutusu = document.getElementById("yerArama");

   if (sehir === "" || !sehirVerileri[sehir]) {
      aramaKutusu.value = "";
      aramaKutusu.disabled = true;
   }
   else {
      aramaKutusu.disabled = false;
   }
}

function gezilecekYerleriGoster() {
   yerAramaKutusunuAyarla();

   const sehir = document.getElementById("sehirSecimi").value;
   const aranan = document.getElementById("yerArama").value.trim().toLocaleLowerCase("tr");
   const bilgi = document.getElementById("yerSonucBilgisi");
   const liste = document.getElementById("yerListesi");

   liste.innerHTML = "";

   if (sehir === "" || !sehirVerileri[sehir]) {
      bilgi.textContent = "Gezilecek yerleri görmek için bir şehir seçin.";
      return;
   }

   let kategoriler = secilenKategorileriGetir();

   if (kategoriler.length === 0) {
      kategoriler = Object.keys(kategoriIsimleri);
   }

   let bulunanYerSayisi = 0;

   for (const kategori of kategoriler) {
      const yerler = sehirVerileri[sehir].kategoriler[kategori] || [];

      const uyanYerler = yerler.filter(function(yer){
         const metin = (yer.ad + " " + yer.aciklama).toLocaleLowerCase("tr");
         return metin.includes(aranan);
      });

      if (uyanYerler.length === 0) continue;

      const baslik = document.createElement("h3");
      baslik.textContent = kategoriIsimleri[kategori];
      liste.appendChild(baslik);

      const yerListesi = document.createElement("ul");

      for (const yer of uyanYerler) {
         const madde = document.createElement("li");
         const yerAdi = document.createElement("strong");
         yerAdi.textContent = yer.ad;

         madde.appendChild(yerAdi);
         madde.append(": " + yer.aciklama);
         yerListesi.appendChild(madde);
      }

      liste.appendChild(yerListesi);
      bulunanYerSayisi += uyanYerler.length;
   }

   const sehirAdi = sehirVerileri[sehir].ad;

   if (bulunanYerSayisi === 0) {
      bilgi.textContent = `${sehirAdi} için aramanıza uygun yer bulunamadı.`;
   }
   else {
      bilgi.textContent = `${sehirAdi} için ${bulunanYerSayisi} yer bulundu.`;
   }
}

const enAzGunlukMekan = 3;
const enFazlaGunlukMekan = 5;
const baslangicSaati = 9;
const gunSonuSaati = 21;
const saatAraliklari = [3, 4];

function saatiYaz(saat) {
   return String(saat).padStart(2, "0") + ":00";
}

function gunlukMekanSayisiniHesapla(kategoriSayisi, gunSayisi) {
   const gereken = Math.ceil(kategoriSayisi / gunSayisi);
   return Math.min(enFazlaGunlukMekan, Math.max(enAzGunlukMekan, gereken));
}

function karistir(dizi) {
   const kopya = dizi.slice();

   for (let i = kopya.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const gecici = kopya[i];
      kopya[i] = kopya[j];
      kopya[j] = gecici;
   }

   return kopya;
}

function gununSaatleriniOlustur(mekanSayisi) {
   const saatler = [];
   let saat = baslangicSaati;

   for (let i = 0; i < mekanSayisi; i++) {
      if (i > 0) {
         const kalanAralik = mekanSayisi - 1 - i;
         let aralik = saatAraliklari[(i - 1) % saatAraliklari.length];

         if (saat + aralik + kalanAralik * saatAraliklari[0] > gunSonuSaati) {
            aralik = saatAraliklari[0];
         }

         saat += aralik;
      }

      saatler.push(saatiYaz(saat));
   }

   return saatler;
}

function mekanHavuzunuOlustur(sehir, kategoriler) {
   const kategoriListeleri = [];

   for (const kategori of karistir(kategoriler)) {
      const yerler = sehirVerileri[sehir].kategoriler[kategori] || [];
      const mekanlar = [];

      for (const yer of karistir(yerler)) {
         mekanlar.push({
            ad: yer.ad,
            aciklama: yer.aciklama,
            kategori: kategori
         });
      }

      kategoriListeleri.push(mekanlar);
   }

   const havuz = [];
   const eklenenAdlar = [];
   let sira = 0;
   let mekanKaldi = true;

   while (mekanKaldi) {
      mekanKaldi = false;

      for (const mekanlar of kategoriListeleri) {
         if (sira < mekanlar.length) {
            mekanKaldi = true;
            const mekan = mekanlar[sira];

            if (!eklenenAdlar.includes(mekan.ad)) {
               havuz.push(mekan);
               eklenenAdlar.push(mekan.ad);
            }
         }
      }

      sira++;
   }

   return havuz;
}

function geziPlaniOlustur(sehir, gunSayisi, kategoriler) {
   const havuz = mekanHavuzunuOlustur(sehir, kategoriler);
   const gunlukMekanSayisi = gunlukMekanSayisiniHesapla(kategoriler.length, gunSayisi);
   const gerekenMekanSayisi = gunSayisi * gunlukMekanSayisi;
   const kullanilacakMekanSayisi = Math.min(havuz.length, gerekenMekanSayisi);

   const satirlar = [];
   let siradakiMekan = 0;

   for (let gun = 1; gun <= gunSayisi; gun++) {
      const kalanMekan = kullanilacakMekanSayisi - siradakiMekan;
      const kalanGun = gunSayisi - gun + 1;
      const buGunkuMekanSayisi = Math.ceil(kalanMekan / kalanGun);
      const saatler = gununSaatleriniOlustur(buGunkuMekanSayisi);

      for (let i = 0; i < buGunkuMekanSayisi; i++) {
         const mekan = havuz[siradakiMekan];

         satirlar.push({
            gun: gun,
            saat: saatler[i],
            ad: mekan.ad,
            kategori: mekan.kategori,
            aciklama: mekan.aciklama
         });

         siradakiMekan++;
      }
   }

   const plandakiKategoriler = satirlar.map(function(satir){
      return satir.kategori;
   });

   const eksikKategoriler = kategoriler.filter(function(kategori){
      return !plandakiKategoriler.includes(kategori);
   });

   return {
      satirlar: satirlar,
      toplamMekan: havuz.length,
      yetersiz: havuz.length < gerekenMekanSayisi,
      eksikKategoriler: eksikKategoriler
   };
}

function planTablosunuGoster(sehir, gunSayisi, plan) {
   const planAlani = document.getElementById("olusturulanPlan");
   planAlani.innerHTML = "";

   const baslik = document.createElement("h2");
   baslik.textContent = `${sehirVerileri[sehir].ad} için ${gunSayisi} günlük gezi planın`;
   planAlani.appendChild(baslik);

   if (plan.yetersiz) {
      const bilgiNotu = document.createElement("p");
      bilgiNotu.textContent = `Seçtiğiniz kriterlerde toplam ${plan.toplamMekan} mekan bulunduğu için plan buna göre oluşturuldu.`;
      planAlani.appendChild(bilgiNotu);
   }

   if (plan.eksikKategoriler.length > 0) {
      const eksikAdlar = plan.eksikKategoriler.map(function(kategori){
         return kategoriIsimleri[kategori];
      });

      const eksikNotu = document.createElement("p");
      eksikNotu.textContent = `Günde en fazla ${enFazlaGunlukMekan} mekan olduğu için şu kategoriler bu plana girmedi: ${eksikAdlar.join(", ")}. Yeniden oluşturursanız farklı kategoriler seçilebilir.`;
      planAlani.appendChild(eksikNotu);
   }

   const kaydirmaAlani = document.createElement("div");
   kaydirmaAlani.className = "kaydirilabilir";

   const satirlar = plan.satirlar.map(function(satir){
      return [`${satir.gun}. Gün`, satir.saat, satir.ad, kategoriIsimleri[satir.kategori], satir.aciklama];
   });

   kaydirmaAlani.appendChild(tabloOlustur(["Gün", "Saat", "Mekan", "Kategori", "Açıklama"], satirlar));
   planAlani.appendChild(kaydirmaAlani);

   const kaydetButon = document.createElement("button");
   kaydetButon.type = "button";
   kaydetButon.textContent = "Planı Kaydet";

   const kayitMesaji = document.createElement("p");

   if (plan.satirlar.length < 3) {
      kaydetButon.disabled = true;
      kayitMesaji.className = "plan-uyari";
      kayitMesaji.textContent = "Rotalarda en az 3 durak olması gerektiği için bu plan kaydedilemez. Daha fazla kategori seçerek yeni bir plan oluşturabilirsiniz.";
   }

   kaydetButon.addEventListener("click", function(){
      const rotalar = rotalariGetir();
      rotalar.push(planiRotayaCevir(sehir, gunSayisi, plan));
      rotalariKaydet(rotalar);

      kaydetButon.disabled = true;
      kaydetButon.textContent = "Plan Kaydedildi";
      kayitMesaji.className = "plan-onay";
      kayitMesaji.textContent = "Planınız kaydedildi! Profilinizdeki \"Kaydettiğim Rotalar\" bölümünden görebilirsiniz.";
   });

   planAlani.appendChild(kaydetButon);
   planAlani.appendChild(kayitMesaji);
}

function planiRotayaCevir(sehir, gunSayisi, plan) {
   const durakBilgileri = [];

   for (const satir of plan.satirlar) {
      durakBilgileri.push({
         saat: satir.saat,
         etkinlik: `${satir.gun}. Gün - ${satir.ad}`,
         kategori: satir.kategori
      });
   }

   return {
      id: crypto.randomUUID(),
      planBaslik: `${gunSayisi} Günlük Gezi Planı`,
      sehir: sehir,
      aciklama: `Rotam Türkiye'nin seçtiğiniz kategorilere göre önerdiği ${gunSayisi} günlük plan.`,
      durakBilgileri: durakBilgileri,
      begenildi: false,
      kaydedildi: true,
      begenmeSayisi: 0
   };
}

function hatirlananSehriSec() {
   const hatirlananSehir = localStorage.getItem("secilenSehir");

   if (hatirlananSehir === null || !sehirVerileri[hatirlananSehir]) return;

   const bolge = sehirVerileri[hatirlananSehir].bolge;
   document.getElementById("bolgeSecimi").value = bolge;
   sehirSeciminiDoldur(bolge);
   document.getElementById("sehirSecimi").value = hatirlananSehir;

   localStorage.removeItem("secilenSehir");
}

async function sehirlerSayfasiniHazirla() {
   try {
      sehirVerileri = await sehirVerileriniGetir();
      bolgeSeciminiDoldur();
      sehirSeciminiDoldur("");
      hatirlananSehriSec();
      gezilecekYerleriGoster();
   }
   catch (hata) {
      console.error("Şehir verileri yüklenemedi:", hata);
      document.getElementById("hataMesajiSolda").textContent = "Şehir verileri yüklenemedi. Sayfayı Live Server ile açtığınızdan emin olun.";
   }
}

const geziForm = document.getElementById("geziFormu");

if (geziForm) {
   sehirlerSayfasiniHazirla();

   const bolgeSecimi = document.getElementById("bolgeSecimi");

   bolgeSecimi.addEventListener("change", function(){
      sehirSeciminiDoldur(bolgeSecimi.value);
      gezilecekYerleriGoster();
   });

   document.getElementById("sehirSecimi").addEventListener("change", function(){
      gezilecekYerleriGoster();
   });

   document.getElementById("yerArama").addEventListener("input", function(){
      gezilecekYerleriGoster();
   });

   const kategoriKutulari = document.querySelectorAll(".checkbox-wrapper .check");

   for (const kutu of kategoriKutulari) {
      kutu.addEventListener("change", function(){
         gezilecekYerleriGoster();
      });
   }

   geziForm.addEventListener("submit", function(event) {
      event.preventDefault();

      const hataMesaji = document.getElementById("hataMesajiSolda");
      const onayMesaji = document.getElementById("onayMesajiSolda");
      hataMesaji.textContent="";
      onayMesaji.textContent="";

      const sehir = document.getElementById("sehirSecimi").value;
      const gun = document.getElementById("gunSayisi").value;
      const kategoriler = secilenKategorileriGetir();

      if (sehir === "" || gun === "") {
         hataMesaji.textContent = "Lütfen tüm zorunlu alanları doldurun.";
         return;
      }

      const gunSayisi = Number(gun);

      if (!Number.isInteger(gunSayisi) || gunSayisi < 1 || gunSayisi > 3) {
         hataMesaji.textContent = "Gün sayısı 1 ile 3 arasında olmalıdır.";
         return;
      }

      if (kategoriler.length === 0) {
         hataMesaji.textContent = "En az bir kategori seçiniz!";
         return;
      }

      const plan = geziPlaniOlustur(sehir, gunSayisi, kategoriler);

      if (plan.satirlar.length === 0) {
         hataMesaji.textContent = "Seçtiğiniz kategorilerde bu şehir için mekan bulunamadı.";
         return;
      }

      planTablosunuGoster(sehir, gunSayisi, plan);
      onayMesaji.textContent = "Planınız oluşturuldu! Aşağıdaki tablodan inceleyebilirsiniz.";

      document.getElementById("olusturulanPlan").scrollIntoView();

      const formData = {
         sehir: sehir,
         gun: gunSayisi,
         kategoriler: kategoriler
      };

      console.log("Form Verileri:", formData);
   });

}
/*sehirler.html bitiş */

/*index.html başlangıç */
const populerSehirKartlari = document.querySelectorAll(".link-bolme-karti[data-sehir]");

for (const kart of populerSehirKartlari) {
   kart.addEventListener("click", function(){
      localStorage.setItem("secilenSehir", kart.dataset.sehir);
   });
}
/*index.html bitiş */

/*profil.html başlangıç */
function tarihiTakvimBicimineCevir(tarih) {
   const parcalar = tarih.split("/");
   return `${parcalar[2]}-${parcalar[1]}-${parcalar[0]}`;
}

function tarihiSayfaBicimineCevir(tarih) {
   const parcalar = tarih.split("-");
   return `${parcalar[2]}/${parcalar[1]}/${parcalar[0]}`;
}

function isimSoyisimiDuzenle(metin) {
   const kelimeler = metin.trim().split(/\s+/);
   const soyisim = kelimeler.pop().toLocaleUpperCase("tr");

   const isimler = kelimeler.map(function(kelime){
      return kelime.charAt(0).toLocaleUpperCase("tr") + kelime.slice(1).toLocaleLowerCase("tr");
   });

   return isimler.join(" ") + " " + soyisim;
}

function profilBilgileriniGoster() {
   const kayitliBilgiler = localStorage.getItem("profilBilgileri");

   if (kayitliBilgiler === null) return;

   const bilgiler = JSON.parse(kayitliBilgiler);

   document.getElementById("profilIsim").textContent = bilgiler.isimSoyisim;
   document.getElementById("profilKullaniciAdi").textContent = bilgiler.kullaniciAdi;
   document.getElementById("profilDogumTarihi").textContent = bilgiler.dogumTarihi;
}

const profilDuzenleFormu = document.getElementById("profilDuzenleFormu");

if (profilDuzenleFormu) {
   const profilDuzenleButon = document.getElementById("profilDuzenleButon");
   const profilMesaji = document.getElementById("profilMesaji");

   profilBilgileriniGoster();

   function duzenlemeFormunuKapat() {
      profilDuzenleFormu.hidden = true;
      profilDuzenleButon.style.display = "";
   }

   profilDuzenleButon.addEventListener("click", function(){
      document.getElementById("duzenleIsim").value = document.getElementById("profilIsim").textContent;
      document.getElementById("duzenleKullaniciAdi").value = document.getElementById("profilKullaniciAdi").textContent;
      document.getElementById("duzenleDogumTarihi").value = tarihiTakvimBicimineCevir(document.getElementById("profilDogumTarihi").textContent);

      profilMesaji.textContent = "";
      profilDuzenleButon.style.display = "none";
      profilDuzenleFormu.hidden = false;
   });

   document.getElementById("profilDuzenleIptal").addEventListener("click", function(){
      profilMesaji.textContent = "";
      duzenlemeFormunuKapat();
   });

   profilDuzenleFormu.addEventListener("submit", function(event){
      event.preventDefault();

      profilMesaji.className = "plan-uyari";
      profilMesaji.textContent = "";

      const isimSoyisim = document.getElementById("duzenleIsim").value.trim();
      const kullaniciAdi = document.getElementById("duzenleKullaniciAdi").value.trim();
      const dogumTarihi = document.getElementById("duzenleDogumTarihi").value;

      if (isimSoyisim.split(/\s+/).length < 2) {
         profilMesaji.textContent = "Lütfen isminizi ve soyisminizi yazın.";
         return;
      }

      if (!/^[A-Za-z0-9_]{3,20}$/.test(kullaniciAdi)) {
         profilMesaji.textContent = "Kullanıcı adı 3-20 karakter olmalı ve yalnızca Türkçe karakter içermeyen harf, rakam ve alt çizgi (_) içermelidir.";
         return;
      }

      if (dogumTarihi === "") {
         profilMesaji.textContent = "Lütfen doğum tarihinizi seçin.";
         return;
      }

      if (new Date(dogumTarihi) > new Date()) {
         profilMesaji.textContent = "Doğum tarihi ileri bir tarih olamaz.";
         return;
      }

      const bilgiler = {
         isimSoyisim: isimSoyisimiDuzenle(isimSoyisim),
         kullaniciAdi: kullaniciAdi,
         dogumTarihi: tarihiSayfaBicimineCevir(dogumTarihi)
      };

      localStorage.setItem("profilBilgileri", JSON.stringify(bilgiler));

      profilBilgileriniGoster();
      duzenlemeFormunuKapat();

      profilMesaji.className = "plan-onay";
      profilMesaji.textContent = "Profiliniz güncellendi!";
   });
}

const profilSekmesi = document.getElementById("profilSekmesi");

if (profilSekmesi) {
   profilSekmesi.addEventListener("submit", function(event){
      event.preventDefault();

      const sifreMesaji = document.getElementById("sifreMesaji");
      const mevcutSifre = document.getElementById("mevcutSifre").value;
      const yeniSifre = document.getElementById("yeniSifre").value;
      const yeniSifreTekrar = document.getElementById("yeniSifreTekrar").value;

      sifreMesaji.className = "plan-uyari";

      if (mevcutSifre === "" || yeniSifre === "" || yeniSifreTekrar === "") {
         sifreMesaji.textContent = "Lütfen tüm şifre alanlarını doldurun.";
         return;
      }

      if (mevcutSifre !== localStorage.getItem("profilSifre")) {
         sifreMesaji.textContent = "Mevcut şifreniz hatalı.";
         return;
      }

      if (yeniSifre.length < 8) {
         sifreMesaji.textContent = "Yeni şifreniz en az 8 karakter olmalıdır.";
         return;
      }

      if (yeniSifre === mevcutSifre) {
         sifreMesaji.textContent = "Yeni şifreniz mevcut şifrenizden farklı olmalıdır.";
         return;
      }

      if (yeniSifre !== yeniSifreTekrar) {
         sifreMesaji.textContent = "Yeni şifreler birbiriyle eşleşmiyor.";
         return;
      }

      localStorage.setItem("profilSifre", yeniSifre);
      profilSekmesi.reset();

      sifreMesaji.className = "plan-onay";
      sifreMesaji.textContent = "Şifreniz güncellendi!";
   });

   const profilEposta = document.getElementById("profilEposta");
   const kayitliEposta = localStorage.getItem("profilEposta");

   if (kayitliEposta !== null) {
      profilEposta.textContent = kayitliEposta;
   }

   function girisYapanEpostayiGoster() {
      if (localStorage.getItem("girisYapildi") === "true") {
         document.getElementById("girisYapanEposta").textContent = localStorage.getItem("profilEposta");
      }
   }

   girisYapanEpostayiGoster();

   document.getElementById("epostaGuncelleButon").addEventListener("click", function(){
      const epostaMesaji = document.getElementById("epostaMesaji");
      const eskiEposta = document.getElementById("mevcut-email").value.trim();
      const yeniEposta = document.getElementById("yeni-email").value.trim();

      epostaMesaji.className = "plan-uyari";

      if (eskiEposta === "" || yeniEposta === "") {
         epostaMesaji.textContent = "Lütfen iki e-posta alanını da doldurun.";
         return;
      }

      if (eskiEposta !== profilEposta.textContent) {
         epostaMesaji.textContent = "Eski e-posta adresiniz hatalı.";
         return;
      }

      if (!epostaGecerliMi(yeniEposta)) {
         epostaMesaji.textContent = "Lütfen geçerli bir e-posta adresi girin.";
         return;
      }

      if (yeniEposta === eskiEposta) {
         epostaMesaji.textContent = "Yeni e-posta adresiniz eskisinden farklı olmalıdır.";
         return;
      }

      localStorage.setItem("profilEposta", yeniEposta);
      profilEposta.textContent = yeniEposta;
      girisYapanEpostayiGoster();
      profilSekmesi.reset();

      epostaMesaji.className = "plan-onay";
      epostaMesaji.textContent = "E-posta adresiniz güncellendi!";
   });

   document.getElementById("cikisYapButon").addEventListener("click", function(){
      const onay = confirm("Çıkış yapmak istediğinize emin misiniz?");

      if (onay) {
         localStorage.removeItem("girisYapildi");
         window.location.href = "giris.html";
      }
   });
}
/*profil.html bitiş */

/*giris.html ve kayit.html başlangıç */
function epostaGecerliMi(eposta) {
   return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta);
}

const girisFormu = document.getElementById("girisFormu");

if (girisFormu) {
   girisFormu.addEventListener("submit", function(event){
      event.preventDefault();

      const girisMesaji = document.getElementById("girisMesaji");
      const eposta = document.getElementById("eposta").value.trim();
      const sifre = document.getElementById("sifre").value;

      girisMesaji.className = "plan-uyari";

      if (eposta === "" || sifre === "") {
         girisMesaji.textContent = "Lütfen e-posta ve şifrenizi girin.";
         return;
      }

      if (!epostaGecerliMi(eposta)) {
         girisMesaji.textContent = "Lütfen geçerli bir e-posta adresi girin.";
         return;
      }

      if (sifre.length < 8) {
         girisMesaji.textContent = "Şifreniz en az 8 karakter olmalıdır.";
         return;
      }

      if (eposta !== localStorage.getItem("profilEposta")) {
         girisMesaji.textContent = "Bu e-posta ile kayıtlı bir hesap bulunamadı.";
         return;
      }

      if (sifre !== localStorage.getItem("profilSifre")) {
         girisMesaji.textContent = "Şifreniz hatalı.";
         return;
      }

      localStorage.setItem("girisYapildi", "true");
      girisFormu.reset();

      girisMesaji.className = "plan-onay";
      girisMesaji.textContent = "Giriş başarılı!";
   });
}

const kayitFormu = document.getElementById("kayitFormu");

if (kayitFormu) {
   kayitFormu.addEventListener("submit", function(event){
      event.preventDefault();

      const kayitMesaji = document.getElementById("kayitMesaji");
      const eposta = document.getElementById("eposta").value.trim();
      const sifre = document.getElementById("sifre").value;
      const sifreTekrar = document.getElementById("sifreTekrar").value;

      kayitMesaji.className = "plan-uyari";

      if (eposta === "" || sifre === "" || sifreTekrar === "") {
         kayitMesaji.textContent = "Lütfen tüm alanları doldurun.";
         return;
      }

      if (!epostaGecerliMi(eposta)) {
         kayitMesaji.textContent = "Lütfen geçerli bir e-posta adresi girin.";
         return;
      }

      if (sifre.length < 8) {
         kayitMesaji.textContent = "Şifreniz en az 8 karakter olmalıdır.";
         return;
      }

      if (sifre !== sifreTekrar) {
         kayitMesaji.textContent = "Şifreler birbiriyle eşleşmiyor.";
         return;
      }

      if (eposta === localStorage.getItem("profilEposta") && localStorage.getItem("profilSifre") !== null) {
         kayitMesaji.textContent = "Bu e-posta ile zaten bir hesap var.";
         return;
      }

      localStorage.setItem("profilEposta", eposta);
      localStorage.setItem("profilSifre", sifre);
      localStorage.removeItem("girisYapildi");
      kayitFormu.reset();

      kayitMesaji.className = "plan-onay";
      kayitMesaji.textContent = "Kayıt başarılı!";
   });
}
/*giris.html ve kayit.html bitiş */

/*sizlerdenGelenler.html başlangıç */
const planForm = document.getElementById("saatlikPlanFormu");
if (planForm) {
   const btnDurakEkle = document.getElementById("btnDurakEkle");
   const btnDurakCikar = document.getElementById("btnDurakCikar");
   const durakKutusu = document.getElementById("duraklarKutusu");
   let durakSayisi = 3;

   const parametreler = new URLSearchParams(window.location.search);
   const duzenlenecekId = parametreler.get("duzenle");

   const duzenlenecekRota = rotayiBul(rotalariGetir(), duzenlenecekId) || null;

   async function rotaFormunuHazirla() {
      try {
         sehirVerileri = await sehirVerileriniGetir();
         sehirSeciminiDoldur("", document.getElementById("sehir"));
      }
      catch (hata) {
         console.error("Şehir verileri yüklenemedi:", hata);
         document.getElementById("hataMesajiOrtada").textContent = "Şehir listesi yüklenemedi. Sayfayı Live Server ile açtığınızdan emin olun.";
      }

      if (duzenlenecekRota !== null){
         document.getElementById("planGonderButon").textContent = "Değişiklikleri Kaydet";
         document.getElementById("duzenlemeIptalAlani").hidden = false;
         document.getElementById("duzenlemeIptalButon").addEventListener("click", function(){
            window.location.href = "profil.html#paylasilan-rotalar";
         });
         document.getElementById("planBasligi").value = duzenlenecekRota.planBaslik;
         document.getElementById("sehir").value = duzenlenecekRota.sehir;
         document.getElementById("aciklama").value = duzenlenecekRota.aciklama;

         while(durakSayisi < duzenlenecekRota.durakBilgileri.length){
            durakEkle();
         }

         for (let i = 0;i < duzenlenecekRota.durakBilgileri.length; i++){
            const durak = duzenlenecekRota.durakBilgileri[i];

            document.getElementById(`saat${i+1}`).value = durak.saat;
            document.getElementById(`etkinlik${i+1}`).value = durak.etkinlik;
            document.getElementById(`etkinlikKategori${i+1}`).value = durak.kategori;
         }
      }
   }

   rotaFormunuHazirla();

   function durakGununuBul(etkinlik) {
      if (!etkinlik.includes(". Gün - ")) return "";

      return etkinlik.split(". Gün - ")[0];
   }

   function durakEkle(){
      durakSayisi++;
      const yeniDurak = document.createElement("div");
      yeniDurak.className = "durak";

      yeniDurak.innerHTML = `
         <hr>
         <label for="saat${durakSayisi}">${durakSayisi}. Durak Saati:</label><br>
         <input type="time" id="saat${durakSayisi}">
         <br><br>
         <label for="etkinlik${durakSayisi}">Etkinlik:</label><br>
         <input type="text" id="etkinlik${durakSayisi}">
         <br><br>
         <label for="etkinlikKategori${durakSayisi}">Etkinliğin kategorisi</label><br>  
         <select id="etkinlikKategori${durakSayisi}">
            <option value="dogalGuzellikler">Doğal Güzellikler</option>
            <option value="tarihiYerler">Tarihi ve Kültürel Yerler</option>
            <option value="yemek">Yeme-İçme</option>
            <option value="eglence">Eğlence ve Etkinlikler</option>
            <option value="muzeSanat">Müze ve Sanat</option>
            <option value="alisveris">Alışveriş ve Çarşılar</option>
            <option value="sporAktivite">Açık Hava Aktiviteleri</option>
         </select>
      `;

      durakKutusu.appendChild(yeniDurak);
   }

   btnDurakEkle.addEventListener("click", function(){
      durakEkle();
   });

   btnDurakCikar.addEventListener("click", function(event){
      if(durakSayisi > 3){
         durakSayisi--;
         durakKutusu.lastElementChild.remove();
      }
      else{
         alert("En az 3 durak bulunmalıdır!");
      }
   });

   planForm.addEventListener("submit", function(event) {
      event.preventDefault();

      const hataMesaji = document.getElementById("hataMesajiOrtada");
      const onayMesaji = document.getElementById("onayMesajiOrtada");
      hataMesaji.textContent="";
      onayMesaji.textContent="";
      const planBaslik = document.getElementById("planBasligi").value.trim();
      const sehir = document.getElementById("sehir").value;
      const aciklama = document.getElementById("aciklama").value;

      if (planBaslik === "" || sehir === ""){
         hataMesaji.textContent = "Lütfen şehri ve plan başlığı kısmını doldurun.";
         return;
      }  

      const durakBilgileri = [];

      for (let i = 1; i <= durakSayisi; i++){
         const saat = document.getElementById(`saat${i}`).value;
         const etkinlik = document.getElementById(`etkinlik${i}`).value.trim();
         const kategori = document.getElementById(`etkinlikKategori${i}`).value;

         if (saat === "" || etkinlik === "") {
            hataMesaji.textContent = `${i}. durağın zorunlu alan(lar)ını doldurun.`;
            return;
         }

         const oncekiDurak = durakBilgileri[durakBilgileri.length - 1];

         if (oncekiDurak && durakGununuBul(oncekiDurak.etkinlik) === durakGununuBul(etkinlik) && saat <= oncekiDurak.saat) {
            hataMesaji.textContent = `${i}. durağın saati, ${i - 1}. durağın saatinden sonra olmalıdır.`;
            return;
         }

         durakBilgileri.push({
            saat: saat,
            etkinlik: etkinlik,
            kategori: kategori
         });
      }

      const rotalar = rotalariGetir();

      if (duzenlenecekId !== null){
         const rota = rotayiBul(rotalar, duzenlenecekId);

         if (!rota){
            hataMesaji.textContent = "Düzenlenecek rota bulunamadı!";
            return;
         }

         rota.planBaslik = planBaslik;
         rota.sehir = sehir;
         rota.aciklama = aciklama;
         rota.durakBilgileri = durakBilgileri;
      }
      else{
         const planData = {
            id: crypto.randomUUID(),
            planBaslik: planBaslik,
            sehir: sehir,
            aciklama: aciklama,
            durakBilgileri: durakBilgileri,
            begenildi: false,
            kaydedildi: false,
            begenmeSayisi: 0
         };

      rotalar.push(planData);

      onayMesaji.textContent = "Planınız başarıyla alındı!";
      }
      rotalariKaydet(rotalar);

      if (duzenlenecekId !== null){
         alert("Rotanız başarıyla düzenlendi!");
         window.location.href = "profil.html#paylasilan-rotalar";
         return;
      }

      rotalariGoster();

      planForm.reset();

      while(durakSayisi > 3){
         durakSayisi--;
         durakKutusu.lastElementChild.remove();
      }
   });   
}
/*sizlerdenGelenler.html bitiş */

async function sayfayiBaslat() {
   try {
      sehirVerileri = await sehirVerileriniGetir();
   }
   catch (hata) {
      console.error("Şehir verileri yüklenemedi:", hata);
   }

   rotalariGoster();
}

sayfayiBaslat();