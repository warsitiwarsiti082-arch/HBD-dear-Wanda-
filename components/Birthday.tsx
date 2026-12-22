"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { birthday, photoList } from "../lib/birthday";

type Stage = "cover" | "keys" | "wrong" | "success" | "letter1" | "letter2" | "menu" | "memories" | "flowers" | "song";
const choices = ["15-05-06", "23-05-06", "05-06-06", "12-12-26", "02-06-06", "15-06-06"];

export default function Birthday() {
  const [stage, setStage] = useState<Stage>("cover");
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  async function toggleMusic() {
    const audio = audioRef.current;
    if (!audio) return;
    if (musicOn) { audio.pause(); setMusicOn(false); }
    else { try { await audio.play(); setMusicOn(true); } catch { setMusicOn(false); } }
  }

  function chooseKey(key: string) {
    setStage(key === birthday.secretKey ? "success" : "wrong");
  }

  return (
    <main className="site-shell">
      <audio ref={audioRef} src="/music/wanda.mp3" loop preload="none" />
      <div className="top-note">sebuah kejutan kecil, dibuat khusus untukmu ♡</div>
      <div className="paper-frame">
        <div className="corner corner-left">✧</div><div className="corner corner-right">✧</div>
        <button className="music-toggle" onClick={toggleMusic}>{musicOn ? "♫ Musik menyala" : "♫ Nyalakan musik"}</button>

        {stage === "cover" && <section className="panel cover-panel">
          <div className="tiny-label">HARI ISTIMEWA UNTUK</div>
          <div className="cake">♡</div>
          <h1 className="script-title">Happy Birthday</h1>
          <h2 className="name-title">Wanda</h2>
          <p className="subline">23 Desember 2026 · hari spesialmu</p>
          <p className="cover-copy">Ada sesuatu kecil yang ingin aku berikan untukmu. Mungkin sederhana, tetapi dibuat dengan sepenuh hati. Sebelum membukanya, temukan kata kuncinya terlebih dahulu.</p>
          <button className="primary-btn" onClick={() => setStage("keys")}>Buka kejutan <span>→</span></button>
        </section>}

        {stage === "keys" && <section className="panel key-panel">
          <p className="eyebrow">SEBUAH RAHASIA KECIL</p><h1 className="script-title">Pilih Kata Kunci</h1>
          <p className="subline">pilih tanggal yang menjadi kunci kejutan ini</p>
          <div className="key-grid">{choices.map((key) => <button className="key-btn" key={key} onClick={() => chooseKey(key)}>{key}</button>)}</div>
          <p className="hint">Petunjuk: ingat tanggal rahasia yang pernah diberikan ♡</p>
          <button className="text-btn" onClick={() => setStage("cover")}>← Kembali</button>
        </section>}

        {stage === "wrong" && <section className="dialog-panel"><div className="dialog-face">♡</div><h2>Kata Kunci Salah</h2><p>Belum tepat. Coba ingat sekali lagi, ya.</p><button className="light-btn" onClick={() => setStage("keys")}>Coba lagi</button></section>}
        {stage === "success" && <section className="dialog-panel"><div className="dialog-face">♡</div><h2>Yeay, berhasil!</h2><p>Kamu menemukan jalan menuju kejutan ini.</p><button className="light-btn" onClick={() => setStage("letter1")}>Buka surat</button></section>}

        {stage === "letter1" && <section className="letter-page">
          <p className="eyebrow">UNTUKMU</p><h1 className="script-title">Orang Favoritku</h1>
          <div className="letter-paper">
            <p>Ada sesuatu yang sudah lama ingin kusampaikan kepadamu. Mungkin kata-kataku sederhana, tetapi setiap kalimatnya datang langsung dari hati.</p>
            <p>Jadi… maukah kamu membaca surat kecil ini sampai selesai?</p>
          </div>
          <button className="primary-btn" onClick={() => setStage("letter2")}>Lanjut membaca →</button>
        </section>}

        {stage === "letter2" && <section className="letter-page">
          <p className="eyebrow">SEBUAH SURAT KECIL</p><h1 className="script-title">Untuk Wanda</h1>
          <div className="letter-paper long-letter">
            <p>Jika kamu sedang membaca ini, berarti kamu sudah membuka surat kecil yang kutulis khusus untukmu. Mungkin kata-kata ini tidak sempurna, tetapi setiap kalimatnya berasal dari bagian terdalam hatiku.</p>
            <p>Terima kasih sudah menjadi seseorang yang membawa begitu banyak kehangatan ke dalam hidupku. Entah kamu menyadarinya atau tidak, kehadiranmu selalu berhasil membuat hari-hariku terasa lebih indah, bahkan melalui hal-hal kecil yang mungkin terlihat sederhana.</p>
            <p>Mengenalmu adalah salah satu hal terbaik yang pernah terjadi dalam hidupku. Terima kasih untuk setiap tawa, setiap percakapan, dan setiap momen yang telah kita lalui bersama. Kamu membuatku merasa nyaman, dihargai, dan dimengerti dengan cara yang tidak pernah kuduga.</p>
            <p>Aku tidak tahu apa yang akan terjadi di masa depan, tetapi satu hal yang pasti: aku akan selalu bersyukur atas setiap kenangan yang telah kita ciptakan dan setiap perasaan baik yang kamu hadirkan.</p>
            <p>Semoga di hari istimewamu ini, kebahagiaan selalu menemukan jalan untuk datang kepadamu. Jangan pernah meragukan betapa berharganya dirimu. Teruslah menjadi Wanda yang penuh cerita, dan semoga semua hal baik yang kamu impikan perlahan menjadi nyata.</p>
            <p className="signature">Dengan tulus, selalu ♡</p>
          </div>
          <button className="primary-btn" onClick={() => setStage("menu")}>Masih ada kejutan →</button>
        </section>}

        {stage === "menu" && <section className="menu-panel">
          <p className="eyebrow">MASIH ADA LAGI</p><h1 className="script-title">Untukmu, Wanda</h1>
          <p className="subline">Buka satu per satu, ya ♡</p>
          <div className="menu-grid">
            <button className="menu-card" onClick={() => setStage("memories")}><span className="menu-icon">♡</span><strong>Kenangan Kita</strong><small>Our Memories</small></button>
            <button className="menu-card" onClick={() => setStage("flowers")}><span className="menu-icon">✿</span><strong>Bunga Untukmu</strong><small>Flowers for You</small></button>
            <button className="menu-card" onClick={() => setStage("song")}><span className="menu-icon">♫</span><strong>Lagu Untukmu</strong><small>A Song for You</small></button>
          </div>
        </section>}

        {stage === "memories" && <section className="gallery-panel">
          <button className="back-btn" onClick={() => setStage("menu")}>Kembali ♡</button>
          <p className="eyebrow">POTRET-POTRET KECIL</p><h1 className="script-title">Kenangan Kita</h1>
          <p className="subline">Beberapa momen untuk mengingat hari-hari yang indah.</p>
          <div className="photo-grid">{photoList.map((photo, i) => <figure className="photo-card" key={photo}><div className="photo-wrap"><Image src={photo} alt={`Foto Wanda ${i + 1}`} fill sizes="(max-width: 700px) 42vw, 220px" /></div><figcaption>Wanda ♡ {i + 1}</figcaption></figure>)}</div>
        </section>}

        {stage === "flowers" && <section className="flower-panel">
          <button className="back-btn" onClick={() => setStage("menu")}>Kembali ♡</button>
          <div className="flower-copy"><p className="eyebrow">BUNGA UNTUK</p><h1 className="script-title">Orang Favoritku</h1>
            <p>Karena kamu pantas mendapatkan setiap hal indah yang dunia tawarkan.</p>
            <p>Terima kasih sudah menjadi seseorang yang begitu baik, peduli, dan luar biasa. Semoga hari-harimu dipenuhi kebahagiaan, hatimu selalu terasa ringan, dan impianmu perlahan menjadi nyata.</p></div>
          <div className="bouquet" aria-label="Buket bunga matahari">💐</div>
        </section>}

        {stage === "song" && <section className="song-panel">
          <button className="back-btn" onClick={() => setStage("menu")}>Kembali ♡</button>
          <p className="eyebrow">SEBUAH LAGU UNTUKMU</p><h1 className="script-title">Lagu Untukmu</h1>
          <div className="record">♫</div><p className="subline">Putar musik kecil yang disiapkan untukmu.</p>
          <button className="primary-btn" onClick={toggleMusic}>{musicOn ? "Jeda musik Ⅱ" : "Putar musik ▶"}</button>
          <p className="hint">Kamu juga bisa menyalakan atau mematikan musik dari tombol di atas.</p>
        </section>}
      </div>
      <footer>dibuat dengan sepenuh hati · untuk Wanda ♡</footer>
    </main>
  );
}
