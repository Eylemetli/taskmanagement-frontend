# TaskManagement Frontend

Bu proje, ASP.NET Core ile yazılmış TaskManagement API için basit bir React arayüzüdür.  
Kullanıcı, görev ekleyebilir, listeleyebilir, silebilir ve görevlerin durumunu (tamamlandı/bekliyor) güncelleyebilir.

## Kullanılan Teknolojiler

- Vite + React
- JavaScript (ES6+)
- Fetch API ile HTTP istekleri
- Basit CSS (inline stil) ile tasarım

## Özellikler

- Görev ekleme formu (başlık, açıklama, tamamlandı bilgisi)
- Görevleri listeleme
- Görev silme
- Durum güncelleme:
  - Görev kartındaki "Tamamlandı / Bekliyor" etiketine tıklayarak isCompleted değeri değiştirilebilir
- Sağ tarafta küçük bir "İstatistik" paneli:
  - Toplam görev sayısı
  - Tamamlanan görev sayısı
  - Bekleyen görev sayısı
  - Tamamlanma oranı (yüzde)
- Aynı panelde basit bir aylık takvim görünümü:
  - Geçerli ay ve yıl
  - Haftalık gün başlıkları (Pzt–Paz)
  - Bugünün tarihi işaretlenmiş olarak gösterilir

## API Bağlantısı

Uygulama, aşağıdaki backend ile çalışacak şekilde geliştirilmiştir:

- ASP.NET Core TaskManagement API  
- Varsayılan API adresi: `https://localhost:7256/api/tasks`

Frontend tarafında API adresi `src/api.js` dosyasında tanımlıdır.  
Gerekirse bu dosya üzerinden backend URL'i değiştirilebilir.

## Projeyi Çalıştırma

Proje klasöründe:

```bash
npm install
npm run dev

Daha sonra tarayıcıdan şu adrese gidilebilir:
http://localhost:5173

Frontend açıldığında:

Backend (API) çalışmıyorsa, görevler yüklenemez ve konsolda hata görülebilir.
Sağlıklı çalışma için hem backend hem frontend aynı anda çalıştırılmalıdır.
İlgili Backend
Bu React arayüzünün bağlı olduğu API projesi:
https://github.com/Eylemetli/TaskManagement
