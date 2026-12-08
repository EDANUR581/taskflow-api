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

Bu middleware her istekte tarih, HTTP metodu ve URL