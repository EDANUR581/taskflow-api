
# TASKFLOW
## Görev ve Proje Yönetim Sistemi API

### 1. Projenin Amacı
TASKFLOW, bir şirket içerisinde çalışanların görevlerini daha kolay yönetebilmesi amacıyla geliştirilmiş bir REST API projesidir.

Sistem sayesinde görevler oluşturulabilir, listelenebilir, detayları görüntülenebilir, güncellenebilir ve silinebilir.

### 2. Kullanılan Teknolojiler
- Node.js: Sunucu tarafında JavaScript çalıştırmak için kullanılmıştır.
- Express.js: API ve yönlendirme işlemleri için kullanılmıştır.
- JavaScript: Uygulamanın geliştirilmesinde kullanılmıştır.
- Postman: API isteklerini test etmek için kullanılmıştır.

### 3. Projenin Özellikleri
- Yeni görev oluşturma
- Tüm görevleri listeleme
- Görev detaylarını görüntüleme
- Görev bilgilerini güncelleme
- Görev silme
- Gelen istekleri Logger Middleware ile kaydetme

### 4. Görev Bilgileri
Her görev aşağıdaki bilgilerden oluşmaktadır:

- ID: Görevin benzersiz numarası
- Title: Görev başlığı
- Description: Görev açıklaması
- Assignee: Görevden sorumlu kişi
- Status: Görev durumu
- Priority: Görev önceliği
- CreatedAt: Oluşturulma tarihi

### 5. API Adresleri

| Method | Endpoint | İşlev |
|---|---|---|
| GET | /tasks | Görevleri listeleme |
| POST | /tasks | Görev oluşturma |
| GET | /tasks/:id | Görev detayını görüntüleme |
| PUT | /tasks/:id | Görev güncelleme |
| DELETE | /tasks/:id | Görev silme |

### 6. Logger Middleware
Projede API'ye gelen istekleri takip etmek amacıyla Logger Middleware geliştirilmiştir.

Bu middleware gelen isteğin tarihini, HTTP metodunu ve URL adresini terminale yazdırmaktadır.

### 7. Test Süreci
API'nin tüm temel CRUD işlemleri Postman üzerinden test edilmiştir.

Görev listeleme, oluşturma, detay görüntüleme, güncelleme ve silme işlemleri başarıyla gerçekleştirilmiştir.

### 8. Sonuç
TASKFLOW projesi kapsamında Node.js ve Express.js kullanılarak temel REST API geliştirme süreçleri uygulanmıştır. CRUD işlemleri, routing yapısı ve middleware kullanımı gerçekleştirilerek çalışan bir görev yönetim API'si hazırlanmıştır.
