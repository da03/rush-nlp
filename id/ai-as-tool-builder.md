---
layout: tool-builder
essay_locale: id
lang: id
text_direction: ltr
permalink: /id/ai-as-tool-builder/
title: Dari AI pemecah masalah menjadi AI pembuat alat — Model besar membuat model kecil untuk tugas khusus
description: Yuntian Deng membayangkan masa depan ketika siapa pun bisa membuat perangkat lunak dengan bahasa sehari-hari. Lewat Program-as-Weights, model besar menghasilkan program neural kecil yang bisa dijalankan berulang kali di perangkat sendiri.
read_more: Baca artikel lengkap
date_label: 5 Juni 2026
original_en: Naskah asli dalam bahasa Inggris
original_x: Tulisan asli di X
date: 2026-12-20
last_modified_at: 2026-12-20
author: Yuntian Deng
og_type: article
helper: false
---

Bayangkan suatu hari nanti ada “SoftwareGPT”.

Anda membeli robot pembersih rumah baru. Anda memotret beberapa ruangan di rumah, lalu menyebutkan beberapa aturan, misalnya “Hindari kabel di sudut itu.”

Kemudian SoftwareGPT menghasilkan program neural berukuran 20 MB.

Anda memasukkannya ke robot.

Selesai. Sekarang robot Anda bisa membersihkan rumah dengan sempurna. Ia tak perlu lagi memanggil model besar di cloud, sampai kapan pun.

Kita sedang memasuki masa depan seperti ini.

## Dari AI pemecah masalah menjadi AI pembuat alat

Saat ini kita lebih sering menggunakan AI untuk memecahkan masalah.

Anda bertanya, AI menjawab.

Namun, banyak pekerjaan tidak selesai hanya dengan sekali bertanya.

Pekerjaan itu menjadi rutinitas yang **terus berulang**.

Robot pembersih tidak membersihkan rumah Anda sekali saja. Ia membersihkannya setiap hari.

Itulah alasan kita dulu menciptakan perangkat lunak.

Saat suatu pekerjaan berulang, kita tidak ingin memecahkan masalah yang sama dari nol setiap kali mengerjakannya. Kita ingin alat yang bisa dipakai berkali-kali.

Saya yakin AI juga seharusnya bekerja seperti itu, dengan **model** sebagai pengganti kode.

## Menggunakan AI untuk mengompilasi tugas menjadi program neural yang bisa dipakai berulang kali

Daripada meminta model raksasa mengerjakan tugas yang sama berkali-kali, kita cukup memintanya **satu kali** untuk mengompilasi tugas itu menjadi model neural kecil yang dirancang khusus untuk mengerjakannya. Model kecil ini akan menangani tugas tersebut untuk seterusnya.

Model yang dihasilkan itulah program neural, sebuah bentuk baru perangkat lunak.

Yang saya maksud dengan perangkat lunak di sini bukan kode. Yang saya maksud adalah model.

## Bukankah kita sudah menggunakan AI untuk membuat perangkat lunak?

Kita sudah menggunakan AI untuk menghasilkan kode. Namun, hasilnya tetap kode konvensional yang berjalan di atas infrastruktur perangkat lunak lama.

Di masa depan yang saya bayangkan, keluarannya bukan kode.

Keluarannya berupa model, sebuah program neural.

## Seperti apa masa depan itu?

Semua perangkat sejak awal dirancang untuk menjalankan AI.

Laptop, ponsel, mobil, kulkas, dan robot pembersih Anda bisa menjalankan program neural sebagaimana perangkat keras saat ini menjalankan berkas biner.

Bahkan, program neural bisa jadi lebih universal daripada perangkat lunak konvensional. Sebagian besar operasi dasarnya berupa perkalian matriks dan transformasi nonlinier. Kita tidak akan lagi mendengar, “Aplikasi ini sudah tidak bisa dijalankan karena Mac baru tidak lagi mendukung program 32-bit.”

Anda tidak perlu meminta bantuan model besar di cloud setiap kali hendak melakukan sesuatu.

Anda tidak perlu memberi perusahaan akses ke data pribadi Anda untuk selamanya.

Kulkas Anda juga tidak perlu meraih medali emas matematika atau membacakan karya Shakespeare di luar kepala.

Anda mengompilasi program neural satu kali, lalu menjalankannya berkali-kali.

Kembali ke contoh robot pembersih. Model SoftwareGPT yang besar bisa saja berjalan di cloud. Ia bisa memahami beragam jenis rumah dan berbagai batasan saat membersihkannya. Namun, model yang dihasilkannya untuk robot Anda cukup memahami rumah Anda sendiri.

Jika suatu hari Anda mengganti perabot di ruang tamu, Anda tinggal memberi tahu SoftwareGPT.

“Ini yang berubah. Tolong perbarui perangkat lunak robot saya.”

Perangkat lunak neural pun mendapat pembaruan seperti perangkat lunak biasa.

## Mengapa tidak langsung menjalankan model kecil yang sudah dilatih sebelumnya di perangkat sendiri?

Model kecil serbaguna harus memadatkan pengetahuan tentang seluruh dunia ke dalam kapasitasnya yang terbatas. Ia tidak bisa sekaligus menjadi pakar tentang rumah **Anda**.

Program neural khusus bisa mencurahkan **seluruh** kapasitasnya untuk hal-hal yang penting bagi Anda.

Mengandalkan prompt saja tidak cukup untuk membuat model menjadi spesialis. Prompt hanya bisa memunculkan kemampuan yang sudah tersimpan dalam model.

Penyesuaian lebih lanjut lewat fine-tuning memerlukan data yang sebagian besar pengguna enggan kumpulkan sendiri.

## Mengapa tidak menghasilkan kode saja?

Dari segi praktis, tidak semua tugas bisa diselesaikan dengan kode. Mengenali kabel di sudut ruangan atau menilai apakah sebuah pesan mendesak merupakan tugas yang batasannya memang tidak tegas. Sangat sulit, bahkan terkadang mustahil, untuk merumuskannya dalam kode.

Dari segi teknis, sulit melatih model secara menyeluruh dari awal sampai akhir untuk menghasilkan token kode yang diskret. Sebaliknya, proses menghasilkan bobot bernilai kontinu bisa didiferensiasikan. Dengan demikian, kita benar-benar bisa melatih kompiler untuk membuat alat, seperti kita melatih model untuk memecahkan masalah.

Kalau dipikir lebih jauh, bahasa pemrograman diciptakan untuk manusia. Kalau yang membuat dan yang menjalankan program sama-sama mesin, mengapa kita memaksa semuanya melewati bahasa untuk manusia? Langsung saja keluarkan bobotnya.

## Apa yang kita perlukan untuk mewujudkannya?

Cara kita melatih model saat ini terutama menghasilkan pemecah masalah.

ChatGPT dilatih untuk memberikan jawaban yang benar ketika menerima sebuah pertanyaan.

Namun, jika kita ingin AI menjadi pembuat alat, kita perlu cara baru untuk melatihnya.

Sejak tahap prapelatihan, kita seharusnya mengajari model untuk menghasilkan model lain yang bisa menjawab pertanyaan.

Selama ini, tujuan pelatihannya adalah menjawab pertanyaan “Jika masukannya seperti ini, apa keluaran yang benar?”

Sekarang pertanyaannya menjadi “Untuk tugas ini, model seperti apa yang harus saya hasilkan agar model itu bisa memberikan keluaran yang benar untuk setiap masukan?”

## Inilah yang sedang kami bangun dengan ProgramAsWeights

Kami melatih kompiler yang mengubah deskripsi dalam bahasa alami menjadi program neural.

Misalnya, Anda bisa meminta, “Buatkan saya fungsi untuk mengelompokkan pesan berdasarkan apakah pesan itu mendesak atau tidak.”

Kompiler lalu menghasilkan program neural yang berjalan di perangkat Anda sendiri. Kinerjanya jauh melampaui hasil yang diperoleh dengan memberi prompt kepada model berukuran sama.

Kami sudah merilis beberapa contoh nyata. Semuanya berjalan di CPU perangkat pengguna.

1. Bot asisten di situs pribadi saya ([yuntiandeng.com/#ask](https://yuntiandeng.com/#ask))

2. Avatar 3D yang bisa Anda kendalikan dengan instruksi dalam bahasa alami ([programasweights.com/avatar](https://programasweights.com/avatar))

3. Permainan tebak kata dengan tokoh alien yang harus menebak kata rahasia Anda dari petunjuk yang Anda berikan ([programasweights.com/alien](https://programasweights.com/alien))

## Dari konsumen perangkat lunak menjadi pembuat perangkat lunak

Web mengubah kita dari konsumen konten menjadi pembuat konten.

AI akan segera melakukan hal yang sama untuk perangkat lunak.

Di masa depan, orang biasa tidak akan sekadar membeli perangkat lunak buatan perusahaan.

Kita akan menggunakan bahasa sehari-hari untuk mengompilasi perangkat lunak kita sendiri demi menangani pekerjaan yang terus berulang dalam hidup kita.

Web menjadikan semua orang pembuat konten.

AI akan menjadikan semua orang pembuat perangkat lunak.

---

## Riset Program-as-Weights

[Program-as-Weights: A Programming Paradigm for Fuzzy Functions](https://arxiv.org/abs/2607.02512), karya Wentao Zhang, Liliana Hotsko, Woojeong Kim, Pengyu Nie, Stuart Shieber, dan Yuntian Deng. NeurIPS 2026. Pertama kali dirilis pada 2 Juli 2026.

PAW memperkenalkan pemrograman dengan fungsi fuzzy serta antarmuka antara kompiler dan interpreter untuk membuat program neural yang bisa dijalankan berulang kali di perangkat sendiri. Baca [cara PAW membuat dan menjalankan alat neural](https://programasweights.com/research/ai-as-tool-builder/) dan [ikhtisar riset](https://programasweights.com/research/), atau [unduh BibTeX makalah ini](https://programasweights.com/reading-list/papers/2607.02512/citation.bib).
