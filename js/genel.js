/*Her sayfada olacaklar başlangıç */

/*Her sayfada olacaklar bitiş */

/*sehirler.html başlangıç */
const geziForm = document.getElementById("geziFormu");

if (geziForm) {
   
   geziForm.addEventListener("submit", function(event) {
      event.preventDefault();

      const hataMesaji = document.getElementById("hataMesajiSolda");
      const onayMesaji = document.getElementById("onayMesajiSolda");
      hataMesaji.textContent="";
      onayMesaji.textContent="";

      const sehir = document.getElementById("sehirSecimi").value;
      const gun = document.getElementById("gunSayisi").value;
      const dogal_guzellik = document.getElementById("kategori-doga").checked;
      const tarihi_yerler = document.getElementById("kategori-tarih").checked;
      const yemek = document.getElementById("kategori-yemek").checked;
      const eglence = document.getElementById("kategori-eglence").checked;

      if (sehir === "" || gun === "") {
         hataMesaji.textContent = "Lütfen tüm zorunlu alanları doldurun.";
         return;
      }

      const check_box = [];
      if (dogal_guzellik) check_box.push("Doğal Güzellikler");
      if (tarihi_yerler) check_box.push("Tarihi Yerler");
      if (yemek) check_box.push("Yeme-İçme");
      if (eglence) check_box.push("Eğlence ve Gece Hayatı");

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

/*sizlerdenGelenler.html başlangıç */
const planForm = document.getElementById("saatlikPlanFormu");

if (planForm) {
   planForm.addEventListener("submit", function(event) {
      event.preventDefault();

      const hataMesaji = document.getElementById("hataMesajiOrtada");
      const onayMesaji = document.getElementById("onayMesajiOrtada");
      hataMesaji.textContent="";
      onayMesaji.textContent="";

      const planBaslik = document.getElementById("planBasligi").value.trim();
      const sehir = document.getElementById("sehir").value;
      const saat1 = document.getElementById("saat1").value;
      const etkinlik1 = document.getElementById("etkinlik1").value.trim(); 
      const etkinlikKategori1 = document.getElementById("etkinlikKategori1").value;
      const aciklama = document.getElementById("aciklama").value;

      if(planBaslik === "" || sehir === "" || etkinlik1 === "" || saat1 === ""){
         hataMesaji.textContent = "Lütfen tüm zorunlu alanları doldurun.";
         return;
      }
      onayMesaji.textContent = "Planınız başarıyla alındı!";

      const planData = {
            planBaslik: planBaslik,
            sehir: sehir,
            saat1: saat1,
            etkinlik1: etkinlik1,
            etkinlikKategori1: etkinlikKategori1,
            aciklama: aciklama
      };

      console.log("Plan Verileri:", planData);
      planForm.reset();
   });
}
/*sizlerdenGelenler.html bitiş */