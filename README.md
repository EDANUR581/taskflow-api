# TASKFLOW - Görev ve Proje Yönetim Sistemi API

## Proje Hakkında

TASKFLOW, bir şirket içerisinde çalışanların görevlerini yönetebilmesi amacıyla geliştirilmiş REST API projesidir.

Node.js ve Express.js kullanılarak geliştirilen sistem üzerinden görev oluşturma, listeleme, detay görüntüleme, güncelleme ve silme işlemleri gerçekleştirilebilir.

## Kullanılan Teknolojiler

- Node.js
- Express.js
- JavaScript
- Postman

## Kurulum

1. Projeyi GitHub üzerinden bilgisayarınıza indirin.
2. Proje klasörünü terminalde açın.
3. Gerekli paketleri yükleyin:

```bash
npm install
```

4. Sunucuyu başlatın:

```bash
node server.js
```

Sunucu `http://localhost:3000` adresinde çalışır.

## API Endpointleri

| HTTP Method | Endpoint | Açıklama |
|---|---|---|
| GET | `/tasks` | Tüm görevleri listeler |
| POST | `/tasks` | Yeni görev oluşturur |
| GET | `/tasks/:id` | Görev detayını getirir |
| PUT | `/tasks/:id` | Görevi günceller |
| DELETE | `/tasks/:id` | Görevi siler |

## Görev Bilgileri

Her görev aşağıdaki alanlardan oluşur:

- `id`: Görevin benzersiz numarası
- `title`: Görev başlığı
- `description`: Görev açıklaması
- `assignee`: Görevden sorumlu kişi
- `status`: Görev durumu
- `priority`: Görev önceliği
- `createdAt`: Oluşturulma tarihi

## Logger Middleware

Projede gelen HTTP isteklerini takip etmek amacıyla Logger Middleware kullanılmıştır.

Her istekte tarih, HTTP metodu ve URL bilgisi terminal ekranına yazdırılır.

## Veri Saklama

Bu projenin mevcut sürümünde görev verileri JavaScript dizisi içerisinde bellekte tutulmaktadır. Kalıcı bir veritabanı bağlantısı bulunmamaktadır. Sunucu yeniden başlatıldığında veriler başlangıç durumuna döner.

## Test

API'nin CRUD işlemleri Postman kullanılarak test edilmiştir.

Test ekran görüntüleri `Postman-Testleri` klasöründe bulunmaktadır.

## GitHub

Projenin kaynak kodlarına aşağıdaki bağlantıdan ulaşılabilir:

https://github.com/EDANUR581/taskflow-api

## Sonuç

TASKFLOW projesi kapsamında Node.js ve Express.js kullanılarak temel REST API geliştirme süreçleri uygulanmıştır. CRUD işlemleri, routing yapısı ve middleware kullanımı gerçekleştirilerek çalışan bir görev yönetim API'si hazırlanmıştır.