import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gizlilik Politikası · Bahattin Ercan",
  description:
    "Kişisel yayın araçlarının (YouTube Shorts / LinkedIn) hangi verileri işlediği, nerede sakladığı ve nasıl silindiği.",
  robots: { index: true, follow: true },
};

const updated = "2026-11-15";

export default function GizlilikPage() {
  return (
    <main className="wrap">
      <article className="legal">
        <p className="eyebrow">Gizlilik · Privacy</p>
        <h1 className="h2">
          <span className="prompt" aria-hidden="true">
            &gt;{" "}
          </span>
          Gizlilik Politikası
        </h1>
        <p className="note">Son güncelleme: {updated} · İletişim: bahattin.ercan.43@gmail.com</p>

        <p>
          Bu sayfa, kendi projelerimi tanıtmak için kullandığım <strong>kendi sunucumda çalışan</strong>{" "}
          yayın araçlarını kapsar: YouTube kanalına video yükleyen ve kanal bilgilerini güncelleyen araç
          (Google OAuth) ile LinkedIn paylaşım aracı (self-hosted Postiz). Bu araçlar ticari bir hizmet
          olarak üçüncü kişilere sunulmaz; yalnızca kendi hesaplarımda çalışır.
        </p>

        <h2>Hangi veriler işlenir</h2>
        <ul>
          <li>
            <strong>Google / YouTube:</strong> kanal kimliği, kanal adı, açıklaması, anahtar kelimeleri ve
            yüklediğim videolar. Yetkilendirme için OAuth erişim ve yenileme jetonu (refresh token) saklanır.
          </li>
          <li>
            <strong>LinkedIn:</strong> profil kimliği, ad ve erişim jetonu; paylaştığım post metinleri ve
            görselleri.
          </li>
          <li>
            Yukarıdakiler dışında hiçbir kişisel veri toplanmaz. Takipçi listesi, mesajlar, kişiler,
            reklam veya konum verisi okunmaz.
          </li>
        </ul>

        <h2>Nerede saklanır</h2>
        <ul>
          <li>Jetonlar ve zamanlama kayıtları kendi barındırdığım sunucuda (PostgreSQL + yerel dosya) tutulur.</li>
          <li>Üretilen video ve görsel dosyaları kendi sunucumda ve kendi depolama alanımda durur.</li>
          <li>
            Üçüncü taraf analitik, reklam ağı veya veri aracısı yoktur. Veriler hiçbir üçüncü tarafla
            paylaşılmaz, satılmaz, reklam amacıyla kullanılmaz.
          </li>
        </ul>

        <h2>Google kullanıcı verileri</h2>
        <p>
          Uygulama, Google API Hizmetleri Kullanıcı Verileri Politikası&apos;na ve{" "}
          <em>Limited Use</em> (sınırlı kullanım) gerekliliklerine uyar: Google&apos;dan alınan veriler
          yalnızca burada açıklanan işlevi yerine getirmek için kullanılır, insan eliyle okunmaz, reklam
          veya profilleme amacıyla kullanılmaz ve üçüncü taraflara aktarılmaz.
        </p>

        <h2>Yetkiyi geri alma ve silme</h2>
        <ul>
          <li>
            Yetkiyi istediğin an{" "}
            <a href="https://myaccount.google.com/permissions" rel="noopener noreferrer" target="_blank">
              myaccount.google.com/permissions
            </a>{" "}
            üzerinden kaldırabilirsin; jeton geçersiz olur.
          </li>
          <li>
            Silme talebi için bahattin.ercan.43@gmail.com adresine yazman yeterli: saklanan jeton ve ilgili
            kayıtlar 7 gün içinde silinir.
          </li>
          <li>YouTube&apos;a yüklenmiş videolar kanal sahibi tarafından YouTube Studio&apos;dan silinir.</li>
        </ul>

        <h2>Çerezler</h2>
        <p>
          Uygulamanın kendi paneli yalnızca oturum açmak için zorunlu çerez kullanır. Reklam veya izleme
          çerezi yoktur. Bu web sitesi de çerez kullanmaz.
        </p>

        <hr />

        <h1 className="h2" lang="en">
          <span className="prompt" aria-hidden="true">
            &gt;{" "}
          </span>
          Privacy Policy
        </h1>
        <p className="note" lang="en">
          Last updated: {updated} · Contact: bahattin.ercan.43@gmail.com
        </p>

        <div lang="en">
          <p>
            This page covers the <strong>self-hosted</strong> publishing tools I use to promote my own
            projects: a tool that uploads videos to my YouTube channel and updates its metadata (Google
            OAuth), and a LinkedIn posting tool (self-hosted Postiz). They are not offered as a commercial
            service and run only on my own accounts.
          </p>

          <h2>Data processed</h2>
          <ul>
            <li>
              <strong>Google / YouTube:</strong> channel identifier, channel title, description and
              keywords, and the videos I upload. An OAuth access token and refresh token are stored for
              authorisation.
            </li>
            <li>
              <strong>LinkedIn:</strong> profile identifier, name and access token; the post texts and
              images I publish.
            </li>
            <li>
              Nothing else is collected. Followers, messages, connections, advertising data and location
              are never read.
            </li>
          </ul>

          <h2>Storage</h2>
          <ul>
            <li>Tokens and scheduling records live on a server I host myself (PostgreSQL plus local files).</li>
            <li>Rendered video and image files stay on my own storage.</li>
            <li>
              No third-party analytics, ad networks or data brokers. Data is never shared, sold or used for
              advertising.
            </li>
          </ul>

          <h2>Google user data</h2>
          <p>
            The application complies with the Google API Services User Data Policy, including the Limited
            Use requirements: data received from Google is used only to provide the described
            functionality, is not read by humans, is not used for advertising or profiling, and is not
            transferred to third parties.
          </p>

          <h2>Revoking access and deletion</h2>
          <ul>
            <li>
              Access can be revoked at any time at{" "}
              <a href="https://myaccount.google.com/permissions" rel="noopener noreferrer" target="_blank">
                myaccount.google.com/permissions
              </a>
              ; the token becomes invalid.
            </li>
            <li>
              Email bahattin.ercan.43@gmail.com to request deletion: stored tokens and related records are
              removed within 7 days.
            </li>
            <li>Videos already uploaded are removed by the channel owner from YouTube Studio.</li>
          </ul>

          <h2>Cookies</h2>
          <p>
            The tool panel uses only the session cookie required to sign in. There are no advertising or
            tracking cookies, and this website sets no cookies.
          </p>
        </div>

        <p className="note">
          <a href="/">← Ana sayfa / Home</a>
        </p>
      </article>
    </main>
  );
}
