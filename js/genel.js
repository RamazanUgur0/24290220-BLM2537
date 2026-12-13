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

function rotaTablosuOlustur(rota) {
   const tablo = document.createElement("table");

   tablo.innerHTML = `
      <thead>
         <tr>
            <th>Saat</th>
            <th>Etkinlik</th>
            <th>Kategori</th>
         </tr>
      </thead>
   `;

   const kategoriIsimleri = {
      dogalGuzellikler: "Doğal Güzellikler",
      tarihiYerler: "Tarihi ve Kültürel Yerler",
      yemek: "Yeme-İçme",
      eglence: "Eğlence ve Etkinlikler",
      muzeSanat: "Müze ve Sanat",
      alisveris: "Alışveriş ve Çarşılar",
      sporAktivite: "Açık Hava Aktiviteleri"
   };

   const tbody = document.createElement("tbody");
   for (const durak of rota.durakBilgileri){
      const satir = document.createElement("tr");
      const saat = document.createElement("td");
      const etkinlik = document.createElement("td");
      const kategori = document.createElement("td");

      saat.textContent = durak.saat;
      etkinlik.textContent = durak.etkinlik;
      kategori.textContent = kategoriIsimleri[durak.kategori];

      satir.appendChild(saat);
      satir.appendChild(etkinlik);
      satir.appendChild(kategori);
      tbody.appendChild(satir);
   }

   tablo.appendChild(tbody);

   return tablo;
}

function rotaKartiOlustur(rota){
   const kart = document.createElement("div");
   kart.className = "rota-karti";
   const baslik = rota.planBaslik;

   const sehirler = {
      ankara: "Ankara",
      istanbul: "İstanbul",
      izmir: "İzmir",
      adana: "Adana",
      adiyaman: "Adıyaman",
      afyonkarahisar: "Afyonkarahisar",
      agri: "Ağrı",
      amasya: "Amasya",
      antalya: "Antalya",
      artvin: "Artvin",
      aydin: "Aydın",
      balikesir: "Balıkesir",
      bilecik: "Bilecik",
      bingol: "Bingöl",
      bitlis: "Bitlis",
      bolu: "Bolu",
      burdur: "Burdur",
      bursa: "Bursa",
      canakkale: "Çanakkale",
      cankiri: "Çankırı",
      corum: "Çorum",
      denizli: "Denizli",
      diyarbakir: "Diyarbakır",
      edirne: "Edirne",
      elazig: "Elazığ",
      erzincan: "Erzincan",
      erzurum: "Erzurum",
      eskisehir: "Eskişehir",
      gaziantep: "Gaziantep",
      giresun: "Giresun",
      gumushane: "Gümüşhane",
      hakkari: "Hakkari",
      hatay: "Hatay",
      isparta: "Isparta",
      mersin: "Mersin",
      kars: "Kars",
      kastamonu: "Kastamonu",
      kayseri: "Kayseri",
      kirklareli: "Kırklareli",
      kirsehir: "Kırşehir",
      kocaeli: "Kocaeli",
      konya: "Konya",
      kutahya: "Kütahya",
      malatya: "Malatya",
      manisa: "Manisa",
      kahramanmaras: "Kahramanmaraş",
      mardin: "Mardin",
      mugla: "Muğla",
      mus: "Muş",
      nevsehir: "Nevşehir",
      nigde: "Niğde",
      ordu: "Ordu",
      rize: "Rize",
      sakarya: "Sakarya",
      samsun: "Samsun",
      siirt: "Siirt",
      sinop: "Sinop",
      sivas: "Sivas",
      tekirdag: "Tekirdağ",
      tokat: "Tokat",
      trabzon: "Trabzon",
      tunceli: "Tunceli",
      sanliurfa: "Şanlıurfa",
      usak: "Uşak",
      van: "Van",
      yozgat: "Yozgat",
      zonguldak: "Zonguldak",
      aksaray: "Aksaray",
      bayburt: "Bayburt",
      karaman: "Karaman",
      kirikkale: "Kırıkkale",
      batman: "Batman",
      sirnak: "Şırnak",
      bartin: "Bartın",
      ardahan: "Ardahan",
      igdir: "Iğdır",
      yalova: "Yalova",
      karabuk: "Karabük",
      kilis: "Kilis",
      osmaniye: "Osmaniye",
      duzce: "Düzce"
   };

   const sehir = sehirler[rota.sehir];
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

function rotaSil(id){
   const rotalar = rotalariGetir();

   for (let i=0; i < rotalar.length; i++){
      if(rotalar[i].id === id){
         rotalar.splice(i,1);
         break;
      }
   }

   rotalariKaydet(rotalar);
   rotalariGoster();
}

function rotaBegen(id){
   const rotalar = rotalariGetir();
   for (let i = 0; i < rotalar.length; i++) {
      if (rotalar[i].id === id) {
         if (rotalar[i].begenildi){
            rotalar[i].begenildi = false;
            if (rotalar[i].begenmeSayisi > 0 ){
               rotalar[i].begenmeSayisi--;
            }
         }
         else{
            rotalar[i].begenildi = true;
            rotalar[i].begenmeSayisi++;
         }

         break;
      }
   }
   rotalariKaydet(rotalar);
   rotalariGoster();
}

function rotaKaydet(id){
   const rotalar = rotalariGetir();
   for (let i = 0; i < rotalar.length; i++) {
      if (rotalar[i].id === id) {
         rotalar[i].kaydedildi = !rotalar[i].kaydedildi;
         break;
      }
   }
   rotalariKaydet(rotalar);
   rotalariGoster();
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
}
/*Her sayfada olacaklar bitiş */

/*sehirler.html başlangıç */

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

function hatirlananSehriSec(sehirVerileri) {
   const hatirlananSehir = localStorage.getItem("secilenSehir");

   if (hatirlananSehir === null || !sehirVerileri[hatirlananSehir]) return;

   document.getElementById("sehirSecimi").value = hatirlananSehir;

   localStorage.removeItem("secilenSehir");
}

async function sehirlerSayfasiniHazirla() {
   try {
      const sehirVerileri = await sehirVerileriniGetir();
      hatirlananSehriSec(sehirVerileri);
   }
   catch (hata) {
      console.error("Şehir verileri yüklenemedi:", hata);
      document.getElementById("hataMesajiSolda").textContent = "Şehir verileri yüklenemedi. Sayfayı Live Server ile açtığınızdan emin olun.";
   }
}

const geziForm = document.getElementById("geziFormu");

if (geziForm) {
   sehirlerSayfasiniHazirla();

   geziForm.addEventListener("submit", function(event) {
      event.preventDefault();

      const hataMesaji = document.getElementById("hataMesajiSolda");
      const onayMesaji = document.getElementById("onayMesajiSolda");
      hataMesaji.textContent="";
      onayMesaji.textContent="";

      const sehir = document.getElementById("sehirSecimi").value;
      const gun = document.getElementById("gunSayisi").value;
      
      const dogal_guzellik = document.getElementById("kategori-dogal").checked;
      const tarihi_yerler = document.getElementById("kategori-tarih").checked;
      const yemek = document.getElementById("kategori-yemek").checked;
      const eglence = document.getElementById("kategori-eglence").checked;
      const sanat = document.getElementById("kategori-sanat").checked;
      const avm = document.getElementById("kategori-avm").checked;
      const acikHava = document.getElementById("kategori-doga").checked;

      if (sehir === "" || gun === "") {
         hataMesaji.textContent = "Lütfen tüm zorunlu alanları doldurun.";
         return;
      }

      const check_box = [];
      if (dogal_guzellik) check_box.push("Doğal Güzellikler");
      if (tarihi_yerler) check_box.push("Tarihi Yerler");
      if (yemek) check_box.push("Yeme-İçme");
      if (eglence) check_box.push("Eğlence ve Gece Hayatı");
      if (sanat) check_box.push("Müze ve Sanat");
      if (avm) check_box.push("Alışveriş ve Çarşılar");
      if (acikHava) check_box.push("Açık Hava Aktiviteleri");

      if (check_box.length === 0) {
         hataMesaji.textContent = "En az bir kategori seçiniz!";
         return;
      }
      onayMesaji.textContent = "Form başarıyla gönderildi!";

      const formData = {
         sehir: sehir,
         gun: gun,
         check_box: check_box
      };

      console.log("Form Verileri:", formData);
      geziForm.reset();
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

/*sizlerdenGelenler.html başlangıç */
const planForm = document.getElementById("saatlikPlanFormu");
if (planForm) {
   const btnDurakEkle = document.getElementById("btnDurakEkle");
   const btnDurakCikar = document.getElementById("btnDurakCikar");
   const durakKutusu = document.getElementById("duraklarKutusu");
   let durakSayisi = 3;

   const parametreler = new URLSearchParams(window.location.search);
   const duzenlenecekId = parametreler.get("duzenle");

   let duzenlenecekRota = null;

   if (duzenlenecekId !== null){
      const rotalar = rotalariGetir();

      for (let i = 0;i < rotalar.length; i++){
         if (rotalar[i].id === duzenlenecekId){
            duzenlenecekRota = rotalar[i];
            break;
         }
      }
   }

   if (duzenlenecekRota !== null){
      document.getElementById("planGonderButon").textContent = "Değişiklikleri Kaydet";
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
            <option value="tarihiYerler">Tarihi Yerler</option>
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

         durakBilgileri.push({
            saat: saat,
            etkinlik: etkinlik,
            kategori: kategori
         });
      }

      const rotalar = rotalariGetir();

      if (duzenlenecekId !== null){
         let rotaBulundu = false;

         for (let i = 0;i < rotalar.length;i++){
            if (rotalar[i].id === duzenlenecekId){
               rotalar[i].planBaslik = planBaslik;
               rotalar[i].sehir = sehir;
               rotalar[i].aciklama = aciklama;
               rotalar[i].durakBilgileri = durakBilgileri;

               rotaBulundu = true;
               break;
            }
         }
         if (!rotaBulundu){
            hataMesaji.textContent = "Düzenlenecek rota bulunamadı!";
            return;
         }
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

rotalariGoster();