# URL Shortener API
Một dịch vụ rút gọn URL (URL Shortener) được xây dựng bằng Node.js + Express + MongoDB

## ✨ Tính năng chính

* Rút gọn URL dài thành link ngắn (short URL)
* Redirect tự động từ link ngắn về URL gốc (301 Moved Permanently)
* Theo dõi số lượt click (analytics)
* Đăng ký / Đăng nhập người dùng (JWT Authentication)
* Quản lý link cá nhân: xem danh sách, xem stats, xóa link
* Rate limiting chống abuse (100 requests/IP/phút cho endpoint shorten)
* Validation URL hợp lệ
* Error handling toàn cục
* Cấu trúc dự án sạch (3 tầng: routes → controllers → services)

## 🛠 Công nghệ sử dụng

* Backend: Node.js + Express
* Database: MongoDB + Mongoose
* Authentication: JWT + bcryptjs
* Validation: validator
* Rate Limit: express-rate-limit
* Environment: dotenv

📁 Cấu trúc dự án
texturl-shortener/
├── src/
│   ├── config/          # Kết nối DB
│   ├── controllers/     # Xử lý logic request
│   ├── middlewares/     # Auth, rate limit, error handler
│   ├── models/          # Mongoose schemas (Url, User)
│   ├── routes/          # Định nghĩa routes
│   ├── services/        # Short code generator, URL validator
│   └── index.js
├── .env
├── package.json
└── README.md


## 🚀 Hướng dẫn cài đặt & chạy
### 1. Clone dự án
* Bashgit clone <your-repo-url>
* cd url-shortener

### 2. Cài đặt dependencies
Bashnpm install

### 3. Thiết lập biến môi trường
* Copy file .env.example thành .env:
* Bashcp .env.example .env
* Chỉnh sửa file .env:
* envPORT=3000
* MONGO_URI=mongodb://127.0.0.1:27017/urlshortener
* JWT_SECRET=your_super_secret_key_change_in_production
* BASE_URL=http://localhost:3000

### 4. Chạy MongoDB
Đảm bảo MongoDB đang chạy (local hoặc MongoDB Atlas).

### 5. Chạy server
* Development mode (có nodemon):
* Bashnpm run dev
* Production mode:
* Bashnpm start
* Server sẽ chạy tại: http://localhost:3000

## 📋 API Endpoints

* Đăng kí : POST /api/auth/register
* Đăng nhập : POSt /api/auth/login
* Rút gọn URL : POST /api/shorten
* Redirect đến URL gốc + tăng click : GET /:shortCode
* Xem thống kê click : GET /api/urls/:shortCode/stats
* Lấy danh sách link của user : GET /api/urls
* Xóa link (chỉ owner) : DELETE /api/urls/:shortCode


```json
{
  "info": {
    "_postman_id": "d412c143-4a5b-4434-9c81-1f6435245bae",
    "name": "URL Shortener API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json",
    "_exporter_id": "53524095",
    "_collection_link": "https://go.postman.co/collection/53524095-d412c143-4a5b-4434-9c81-1f6435245bae?source=collection_link"
  },
  "item": [
    {
      "name": "Register",
      "event": [
        {
          "listen": "test",
          "script": {
            "exec": [
              "// Script này chạy sau khi request thành công\r",
              "if (pm.response.code === 200 || pm.response.code === 201) {\r",
              "    try {\r",
              "        const jsonData = pm.response.json();\r",
              "        \r",
              "        if (jsonData.token) {\r",
              "            pm.collectionVariables.set(\"jwt_token\", jsonData.token);\r",
              "            console.log(\"JWT Token đã được lưu tự động!\");\r",
              "        }\r",
              "    } catch (e) {\r",
              "        console.log(\"Không tìm thấy token\");\r",
              "    }\r",
              "}"
            ],
            "type": "text/javascript",
            "packages": {},
            "requests": {}
          }
        }
      ],
      "request": {
        "method": "POST",
        "header": [],
        "body": {
          "mode": "raw",
          "raw": "{\r\n  \"email\": \"testuser@example.com\",\r\n  \"password\": \"123456\"\r\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "{{base_url}}/api/auth/register",
          "host": [
            "{{base_url}}"
          ],
          "path": [
            "api",
            "auth",
            "register"
          ]
        }
      },
      "response": []
    },
    {
      "name": "Login",
      "event": [
        {
          "listen": "test",
          "script": {
            "exec": [
              "// Script này chạy sau khi request thành công\r",
              "if (pm.response.code === 200 || pm.response.code === 201) {\r",
              "    try {\r",
              "        const jsonData = pm.response.json();\r",
              "        \r",
              "        if (jsonData.token) {\r",
              "            pm.collectionVariables.set(\"jwt_token\", jsonData.token);\r",
              "            console.log(\"JWT Token đã được lưu tự động!\");\r",
              "        }\r",
              "    } catch (e) {\r",
              "        console.log(\"Không tìm thấy token\");\r",
              "    }\r",
              "}"
            ],
            "type": "text/javascript",
            "packages": {},
            "requests": {}
          }
        }
      ],
      "request": {
        "method": "POST",
        "header": [],
        "body": {
          "mode": "raw",
          "raw": "{\r\n  \"email\": \"testuser@example.com\",\r\n  \"password\": \"123456\"\r\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "{{base_url}}/api/auth/login",
          "host": [
            "{{base_url}}"
          ],
          "path": [
            "api",
            "auth",
            "login"
          ]
        }
      },
      "response": []
    },
    {
      "name": "Shorten URL(NoAuth)",
      "event": [
        {
          "listen": "test",
          "script": {
            "exec": [
              "const jsonData = pm.response.json();\r",
              "if (jsonData.shortUrl) {\r",
              "    const shortCode = jsonData.shortUrl.split('/').pop();\r",
              "    pm.collectionVariables.set(\"shortCode\", shortCode);\r",
              "    console.log(\"Short code saved: \" + shortCode);\r",
              "}"
            ],
            "type": "text/javascript",
            "packages": {},
            "requests": {}
          }
        }
      ],
      "request": {
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json",
            "type": "text"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\r\n  \"originalUrl\": \"https://www.google.com/search?q=node.js\"\r\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "{{base_url}}/api/shorten",
          "host": [
            "{{base_url}}"
          ],
          "path": [
            "api",
            "shorten"
          ]
        }
      },
      "response": []
    },
    {
      "name": "Shorten URL(Auth)",
      "event": [
        {
          "listen": "test",
          "script": {
            "exec": [
              "const jsonData = pm.response.json();\r",
              "if (jsonData.shortUrl) {\r",
              "    const shortCode = jsonData.shortUrl.split('/').pop();\r",
              "    pm.collectionVariables.set(\"shortCode\", shortCode);\r",
              "    console.log(\"Short code saved: \" + shortCode);\r",
              "}"
            ],
            "type": "text/javascript",
            "packages": {},
            "requests": {}
          }
        }
      ],
      "request": {
        "auth": {
          "type": "bearer",
          "bearer": [
            {
              "key": "token",
              "value": "{{jwt_token}}",
              "type": "string"
            }
          ]
        },
        "method": "POST",
        "header": [
          {
            "key": "Content-Type",
            "value": "application/json",
            "type": "text"
          }
        ],
        "body": {
          "mode": "raw",
          "raw": "{\r\n  \"originalUrl\": \"https://www.google.com/search?q=node.js\"\r\n}",
          "options": {
            "raw": {
              "language": "json"
            }
          }
        },
        "url": {
          "raw": "{{base_url}}/api/shorten",
          "host": [
            "{{base_url}}"
          ],
          "path": [
            "api",
            "shorten"
          ]
        }
      },
      "response": []
    },
    {
      "name": "Redirect(Test)",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{base_url}}/{{shortCode}}",
          "host": [
            "{{base_url}}"
          ],
          "path": [
            "{{shortCode}}"
          ]
        }
      },
      "response": []
    },
    {
      "name": "Get Stats",
      "request": {
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{base_url}}/api/urls/{{shortCode}}/stats",
          "host": [
            "{{base_url}}"
          ],
          "path": [
            "api",
            "urls",
            "{{shortCode}}",
            "stats"
          ]
        }
      },
      "response": []
    },
    {
      "name": "Get My URLs(Logined User)",
      "request": {
        "auth": {
          "type": "bearer",
          "bearer": [
            {
              "key": "token",
              "value": "{{jwt_token}}",
              "type": "string"
            }
          ]
        },
        "method": "GET",
        "header": [],
        "url": {
          "raw": "{{base_url}}/api/urls",
          "host": [
            "{{base_url}}"
          ],
          "path": [
            "api",
            "urls"
          ]
        }
      },
      "response": []
    },
    {
      "name": "Delete URL",
      "request": {
        "method": "GET",
        "header": []
      },
      "response": []
    }
  ],
  "event": [
    {
      "listen": "prerequest",
      "script": {
        "type": "text/javascript",
        "packages": {},
        "requests": {},
        "exec": [
          ""
        ]
      }
    },
    {
      "listen": "test",
      "script": {
        "type": "text/javascript",
        "packages": {},
        "requests": {},
        "exec": [
          ""
        ]
      }
    }
  ],
  "variable": [
    {
      "key": "base_url",
      "value": ""
    },
    {
      "key": "jwt_token",
      "value": ""
    },
    {
      "key": "shortCode",
      "value": ""
    }
  ]
}
```
Body mẫu cho /api/shorten:

```json
{
  "originalUrl": "https://www.google.com/search?q=node.js+express"
}
```


## 📝 Lưu ý khi deploy

* Thay đổi JWT_SECRET mạnh và bí mật
* Sử dụng MongoDB Atlas cho production
* Thêm HTTPS
* Có thể mở rộng: custom short code, QR code, analytics chi tiết (IP, User-Agent...)