# TASKFLOW
## Görev ve Proje Yönetim Sistemi API

### 1. Projenin Amacı

TASKFLOW, bir şirket içerisinde çalışanların görevlerini daha kolay yönetebilmesi amacıyla geliştirilmiş bir REST API projesidir.

Sistem sayesinde görevler oluşturulabilir, listelenebilir, detayları görüntülenebilir, güncellenebilir ve silinebilir.

### 2. Kullanılan Teknolojiler

- **Node.js:** Sunucu tarafında JavaScript çalıştırmak için kullanılmıştır.
- **Express.js:** API ve yönlendirme işlemleri için kullanılmıştır.
- **JavaScript:** Uygulamanın geliştirilmesinde kullanılmıştır.
- **Postman:** API isteklerini test etmek için kullanılmıştır.

### 3. Projenin Özellikleri

- Yeni görev oluşturma
- Tüm görevleri listeleme
- Görev detaylarını görüntüleme
- Görev bilgilerini güncelleme
- Görev silme
- Gelen HTTP isteklerini Logger Middleware ile kaydetme
- Hatalı veya bulunamayan görevler için uygun HTTP durum kodları döndürme

### 4. Görev Bilgileri

Her görev aşağıdaki bilgilerden oluşmaktadır:

- **ID:** Görevin benzersiz numarası
- **Title:** Görev başlığı
- **Description:** Görev açıklaması
- **Assignee:** Görevden sorumlu kişi
- **Status:** Görev durumu
- **Priority:** Görev önceliği
- **CreatedAt:** Oluşturulma tarihi

### 5. API Adresleri

API, `http://localhost:3000` adresinde çalışmaktadır.

| Method | Endpoint | İşlev |
|---|---|---|
| GET | `/tasks` | Görevleri listeleme |
| POST | `/tasks` | Yeni görev oluşturma |
| GET | `/tasks/:id` | Görev detayını görüntüleme |
| PUT | `/tasks/:id` | Görev güncelleme |
| DELETE | `/tasks/:id` | Görev silme |

### 6. Logger Middleware

Projede API'ye gelen HTTP isteklerini takip etmek amacıyla Logger Middleware geliştirilmiştir.

Bu middleware her istekte tarih, HTTP metodu ve URL terminal ekranına yazdırmaktadır.

### 7. Veri Saklama

Projenin mevcut sürümünde görev verileri JavaScript dizisi içerisinde bellekte tutulmaktadır. Kalıcı bir veritabanı bağlantısı bulunmamaktadır.

Sunucu yeniden başlatıldığında görev verileri başlangıç durumuna dönmektedir.

### 8. Test Süreci

API'nin temel CRUD işlemleri Postman üzerinden test edilmiştir.

GET: Görev listeleme ve detay görüntüleme

POST: Yeni görev oluşturma

PUT: Görev güncelleme

DELETE: Görev silme

Test işlemlerine ait ekran görüntüleri Postman-Testleri klasöründe bulunmaktadır.

### 9. Sonuç

TASKFLOW projesi kapsamında Node.js ve Express.js kullanılarak temel REST API geliştirme süreçleri uygulanmıştır.

CRUD işlemleri, routing yapısı ve middleware kullanımı gerçekleştirilerek çalışan bir görev yönetim API'si hazırlanmıştır.