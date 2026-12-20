---
layout: tool-builder
essay_locale: tr
lang: tr
text_direction: ltr
permalink: /tr/ai-as-tool-builder/
title: 'Yapay zekâda problem çözmekten araç geliştirmeye: Büyük modeller küçük ve uzmanlaşmış modelleri nasıl üretir?'
description: Yuntian Deng, ön eğitimde modellere başka modeller üretmeyi öğretme fikrini ve Program-as-Weights ile doğal dilde tarif ettiğimiz işleri tekrar tekrar kullanabileceğimiz sinirsel programlara nasıl dönüştürdüğümüzü anlatıyor.
read_more: Yazının tamamını okuyun
date_label: 5 Haziran 2026
original_en: İngilizce aslı
original_x: X’teki özgün yazı
date: 2026-12-20
last_modified_at: 2026-12-20
author: Yuntian Deng
og_type: article
helper: false
---

Gelecekte “SoftwareGPT” adında bir sistemimiz olduğunu hayal edin.

Evinize yeni bir temizlik robotu alıyorsunuz. Odalarınızın birkaç fotoğrafını çekiyorsunuz. Birkaç kural belirliyorsunuz. Mesela “Şu köşedeki kablolardan uzak dur” diyorsunuz.

Ardından SoftwareGPT, 20 MB’lık bir sinirsel program üretiyor.

Programı robotunuza yüklüyorsunuz.

Hepsi bu. Artık robotunuz buluttaki büyük bir modele bir daha hiç başvurmadan evinizi kusursuzca temizliyor.

İşte böyle bir geleceğe adım atıyoruz.

## Problem çözen yapay zekâdan araç geliştiren yapay zekâya

Bugün yapay zekâyı çoğunlukla problem çözmek için kullanıyoruz.

Siz bir soru soruyorsunuz, o da yanıt veriyor.

Oysa birçok iş, bir kez sorup yanıtını aldığımız bir sorudan ibaret değil.

Bunlar **tekrar tekrar** yaptığımız gündelik işler.

Temizlik robotu evinizi bir kez temizleyip bırakmıyor. Her gün temizliyor.

Geleneksel yazılımı tam da bu yüzden icat ettik.

Bir iş tekrarlanıyorsa her seferinde aynı problemi sıfırdan çözmek istemeyiz. Tekrar kullanabileceğimiz bir araç isteriz.

Bence yapay zekâ da aynısını yapmalı, ama kod yerine **modellerle**.

## İşleri yapay zekâyla tekrar kullanılabilir sinirsel programlara derleyelim

Dev bir modelden aynı işi tekrar tekrar yapmasını istemek yerine, o işin tarifini küçük ve uzmanlaşmış bir sinir ağı modeline derlemesini **bir kez** istiyoruz. O andan itibaren bu işi hep küçük model yapıyor.

Üretilen model, sinirsel programın ta kendisi. Bu, yazılımın yeni bir biçimi.

Yazılım derken kodu kastetmiyorum. Modelleri kastediyorum.

## Yazılım geliştirmek için zaten yapay zekâ kullanmıyor muyuz?

Yapay zekâyı zaten kod üretmek için kullanıyoruz. Ama sonuçta elde ettiğimiz şey hâlâ eski yazılım altyapısı içinde çalışan geleneksel kod.

Benim anlattığım gelecekte ise çıktı kod değil.

Bir model, yani bir sinirsel program.

## Bu gelecek nasıl görünüyor?

Yapay zekâ her cihazın tasarımının ayrılmaz bir parçası hâline geliyor.

Dizüstü bilgisayarınız, telefonunuz, arabanız, buzdolabınız ve temizlik robotunuz, bugünün donanımlarının ikili yürütülebilir dosyaları çalıştırdığı gibi sinirsel programları çalıştırabiliyor.

Hatta sinirsel programlar geleneksel yazılımlardan bile daha evrensel hâle gelebilir. Çünkü temelde yapılan işlemlerin çoğu matris çarpmak ve doğrusal olmayan fonksiyonlar uygulamak. Artık “Yeni Mac, 32 bitlik programları desteklemediği için bu uygulama çalışmıyor” sözünü duymayacağız.

Her seferinde buluttaki büyük modele danışmanız gerekmiyor.

Bir şirketin özel verilerinize sonsuza dek erişebilmesine gerek kalmıyor.

Buzdolabınızın matematik olimpiyatında altın madalya kazanması ya da ezberden Shakespeare okuması gerekmiyor.

Sinirsel programı bir kez derliyor, sonra defalarca çalıştırıyorsunuz.

Temizlik robotuna dönelim. Büyük SoftwareGPT modeli bulutta çalışabilir. Pek çok ev tipini tanıyabilir ve temizlik sırasında uyulması gereken türlü kısıtları anlayabilir. Ama robotunuz için ürettiği modelin yalnızca sizin evinizi tanıması yeterli.

Daha sonra salonunuzun mobilyalarını değiştirirseniz SoftwareGPT’den basit bir ricada bulunmanız yeterli.

“İşte yaptığım değişiklikler. Lütfen robotumun yazılımını güncelle.”

Böylece sinirsel yazılıma da normal bir yazılıma yaptığımız gibi yama uyguluyoruz.

## Neden önceden eğitilmiş küçük bir modeli doğrudan cihazda çalıştırmıyoruz?

Genel amaçlı küçük bir model bütün dünyayı kendi içine sıkıştırmak zorunda. **Sizin** evinizin her ayrıntısına hâkim olamaz.

Uzmanlaşmış bir sinirsel program ise kapasitesinin **tamamını** doğrudan sizin için önemli olan şeylere ayırır.

Yalnızca istem vererek bir modeli uzmanlaştıramazsınız. İstemler ancak modelde zaten var olanı açığa çıkarabilir.

İnce ayar yapmak için de çoğu kullanıcının kendi başına toplamak istemediği verilere ihtiyaç var.

## Peki neden bunun yerine kod üretmiyoruz?

Pratikte her problemi kodla çözemeyiz. Köşedeki kabloyu tanımak ya da bir mesajın acil olup olmadığını anlamak gibi işlerin doğası gereği sınırları belirsizdir. Bunları kodla ifade etmek çok zor, hatta bazen imkânsızdır.

İşin teknik yönü de var. Ayrık kod belirteçleri üreten bir modeli uçtan uca eğitmek zordur. Oysa sürekli değerler alan ağırlıkları üretme işlemi türevlenebilir. Bu sayede, tıpkı modelleri problem çözmek için eğittiğimiz gibi, bir derleyiciyi de araç geliştirmek için gerçekten eğitebiliriz.

İşin felsefi yönüne gelirsek programlama dillerini insanlar için icat ettik. Hem programı yazan hem de çalıştıran birer makineyse neden her şeyi insanların kullandığı bir dilden geçirmek zorunda olalım? Doğrudan ağırlıkları çıktı olarak verelim.

## Bu noktaya gelmek için neye ihtiyacımız var?

Bugünkü eğitim yaklaşımımızla modellere ağırlıklı olarak problem çözmeyi öğretiyoruz.

ChatGPT’yi girdi olarak verilen soruya doğru yanıtı üretecek şekilde eğitiyoruz.

Ama yapay zekânın araç geliştirmesini istiyorsak yeni bir eğitim yaklaşımına ihtiyacımız var.

Modellere ön eğitim sırasında soruları yanıtlayacak başka modeller üretmeyi öğretmeliyiz.

Bugün eğitimdeki hedefimizi “Bu girdi için doğru çıktı nedir?” sorusuyla ifade ediyoruz.

Yeni hedefimiz ise “Bu görev için nasıl bir model üretmeliyim ki hangi girdiyi alırsa alsın doğru çıktıyı üretsin?” sorusunu yanıtlamak.

## ProgramAsWeights ile tam da bunu geliştiriyoruz

Doğal dildeki tarifleri sinirsel programlara dönüştüren bir derleyici eğittik.

Örneğin, “Bana bir mesajın acil olup olmadığını belirleyen bir fonksiyon yaz” diyorsunuz.

Derleyici, cihazınızda çalışan bir sinirsel program üretiyor. Bu program, aynı büyüklükteki bir modele istem vererek elde ettiğimiz sonuçları açık ara geride bırakıyor.

Şimdiden gerçek uygulamalar geliştirdik ve kullanıma sunduk. Hepsi doğrudan kullanıcının cihazındaki işlemcide (CPU) çalışıyor.

1. Kişisel sitemdeki yardımcı bot ([yuntiandeng.com/#ask](https://yuntiandeng.com/#ask))

2. Doğal dilde komutlarla kontrol edebileceğiniz üç boyutlu bir avatar ([programasweights.com/avatar](https://programasweights.com/avatar))

3. Bir uzaylının, verdiğiniz ipuçlarından yola çıkarak aklınızda tuttuğunuz gizli kelimeyi tahmin etmeye çalıştığı bir oyun ([programasweights.com/alien](https://programasweights.com/alien))

## Yazılım tüketiciliğinden yazılım üreticiliğine

Web sayesinde içerik tüketiciliğinden içerik üreticiliğine geçtik.

Yapay zekâ da yazılım için aynısını yapmak üzere.

Gelecekte sıradan insanlar şirketlerin geliştirdiği yazılımları satın almakla yetinmeyecek.

Günlük hayatımızda tekrarlanan işleri doğal dilde tarif edip kendi yazılımlarımızı derleyeceğiz.

Web herkesi içerik üreticisi yaptı.

Yapay zekâ herkesi yazılım üreticisi yapacak.

---

## Program-as-Weights araştırması

[Program-as-Weights: A Programming Paradigm for Fuzzy Functions](https://arxiv.org/abs/2607.02512). Yazarları Wentao Zhang, Liliana Hotsko, Woojeong Kim, Pengyu Nie, Stuart Shieber ve Yuntian Deng. NeurIPS 2026. İlk sürüm 2 Temmuz 2026’da yayımlandı.

PAW, bulanık fonksiyonlarla programlama yaklaşımını ve yerel olarak defalarca çalıştırılabilen sinirsel programlar geliştirmeye yarayan derleyici–yorumlayıcı arayüzünü sunuyor. [PAW’ın sinirsel araçları nasıl oluşturup çalıştırdığını okuyabilir](https://programasweights.com/research/ai-as-tool-builder/), [araştırmanın genel hatlarına göz atabilir](https://programasweights.com/research/) veya [makalenin BibTeX kaydını indirebilirsiniz](https://programasweights.com/reading-list/papers/2607.02512/citation.bib).
