
let mesaj = 
`
Migros'a hoşgeldiniz.
Money Kartiniz varmi ?
1-Evet
2-Hayir
`;

//335
const urunler = [
    {
        urunIsmi : "Süt",
        fiyat : 15
    },
    {
        urunIsmi : "Bebek Bezi",
        fiyat: 100
    },
    {
        urunIsmi : "Kuşbaşi",
        fiyat : 220
    }
]


//true veya false
let sonuc = confirm(mesaj);
let odenecekTutar;

if(sonuc){
    //Money kartı vardır.
    let isim = prompt("Adinizi Giriniz :");
    let soyisim = prompt("Soyisminizi giriniz");

    const musteri = new Musteri(isim,soyisim,sonuc,urunler);
    
     odenecekTutar = musteri.hesapla();

    alert(
        `Müşteri Bilgileri : ${musteri.isim} ${musteri.soyisim}
        Ödenecek Tutar : ${odenecekTutar}
        `);


}else{
    const musteri = new Musteri(null,null,sonuc,urunler);
    odenecekTutar = musteri.hesapla();
    alert(`Ödenecek Tutar : ${odenecekTutar}`)
}