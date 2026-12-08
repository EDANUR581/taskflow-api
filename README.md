
# TASKFLOW - Görev ve Proje Yönetim Sistemi API

## Proje Hakkında
TASKFLOW, görevlerin oluşturulması, listelenmesi, güncellenmesi ve silinmesi için geliştirilmiş REST API projesidir.

Proje, Node.js ve Express.js kullanılarak geliştirilmiştir.

## Kullanılan Teknolojiler
- Node.js
- Express.js
- JavaScript
- Postman

## Kurulum

1. Projeyi bilgisayarınıza indirin.
2. Proje klasörünü terminalde açın.
3. Gerekli paketleri yükleyin:

   npm install

4. Sunucuyu başlatın:

   node server.js

Sunucu 3000 portunda çalışır.

## API Endpointleri

| HTTP Method | Endpoint | Açıklama |
|---|---|---|
| GET | /tasks | Tüm görevleri listeler |
| POST | /tasks | Yeni görev oluşturur |
| GET | /tasks/:id | Görev detayını getirir |
| PUT | /tasks/:id | Görevi günceller |
| DELETE | /tasks/:id | Görevi siler |

## Logger Middleware
API'ye gelen istekler Logger Middleware aracılığıyla terminale kaydedilir.

İstek tarihi, HTTP metodu ve istek adresi görüntülenir.

## Test
API testleri Postman kullanılarak gerçekleştirilmiştir.

GET, POST, PUT ve DELETE işlemleri başarıyla test edilmiştir.
