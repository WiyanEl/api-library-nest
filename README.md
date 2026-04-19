# 📚 Library Management API

API sederhana untuk manajemen peminjaman buku menggunakan **NestJS + TypeScript** dengan pendekatan **Domain-Driven Design (DDD)**.

---

## 🎯 Purpose

Project ini dibuat untuk menyelesaikan technical test backend dengan fokus pada clean architecture, business logic, dan best practice.

---

## 🚀 Features

### 📖 Books

* Melihat daftar buku
* Menampilkan stok buku (tidak termasuk yang sedang dipinjam)
* Filter berdasarkan:

  * title
  * author
  * code

### 👤 Members

* Melihat daftar member
* Menampilkan jumlah buku yang sedang dipinjam
* Status penalty member

### 🔄 Borrowing

#### 1. Pinjam Buku

* Maksimal 2 buku per member
* Buku tidak boleh sedang dipinjam
* Member tidak boleh dalam masa sanksi

#### 2. Kembalikan Buku

* Buku harus milik member tersebut
* Jika lebih dari 7 hari:

  * Member kena sanksi 3 hari

---

## 🏗️ Tech Stack

* **Framework**: NestJS
* **Language**: TypeScript
* **Database**: PostgreSQL
* **ORM**: Prisma
* **Validation**: class-validator
* **API Docs**: Swagger
* **Testing**: Jest
* **Architecture**: Domain-Driven Design (DDD)

---

## 📂 Project Structure

```
src/
│
├── domain/
│   ├── entities/
│   ├── repositories/
│   ├── services/
│
├── application/
│   ├── use-cases/
│
├── infrastructure/
│   ├── repositories/
│   ├── database/
│
├── interfaces/
│   ├── http/controllers/
```

---

## ⚙️ Installation

```bash
# install dependencies
pnpm install

# copy env
cp .env.example .env
```

---

## ▶️ Run Application

```bash
pnpm start:dev
```

App berjalan di:

```
http://localhost:3000/api
```

---

## 📚 API Documentation (Swagger)

```
http://localhost:3000/api/docs
```

---

## 🧪 Testing

```bash
# run all tests
pnpm test

# watch mode
pnpm test:watch

# coverage
pnpm test:cov
```

---

## 📌 Example Endpoints

### 📖 Get Books

```
GET /api/books?title=&author=&code=
```

### 👤 Get Members

```
GET /api/members
```

### 🔄 Borrow Book

```
POST /api/books/borrowing

Body:
{
  "memberId": 1,
  "bookId": 1
}
```

### 🔄 Return Book

```
POST /api/books/return

Body:
{
  "memberId": 1,
  "bookId": 1
}
```

---

## 🧠 Business Rules

* Member maksimal meminjam 2 buku
* Buku tidak dapat dipinjam jika sedang dipinjam oleh member lain
* Member dengan penalty tidak dapat meminjam buku
* Keterlambatan lebih dari 7 hari akan dikenakan penalty 3 hari

---

## 📊 Mock Data

### Books

```json
[
  { "code": "JK-45", "title": "Harry Potter", "author": "J.K Rowling", "stock": 1 },
  { "code": "SHR-1", "title": "A Study in Scarlet", "author": "Arthur Conan Doyle", "stock": 1 },
  { "code": "TW-11", "title": "Twilight", "author": "Stephenie Meyer", "stock": 1 },
  { "code": "HOB-83", "title": "The Hobbit", "author": "J.R.R. Tolkien", "stock": 1 },
  { "code": "NRN-7", "title": "The Lion, the Witch and the Wardrobe", "author": "C.S. Lewis", "stock": 1 }
]
```

### Members

```json
[
  { "code": "M001", "name": "Angga" },
  { "code": "M002", "name": "Ferry" },
  { "code": "M003", "name": "Putri" }
]
```

---

## ✨ Highlights

* Clean Architecture (DDD)
* Separation of Concerns
* Unit Testing (100% passed)
* Validation & Error Handling
* Swagger Documentation

---

## 📌 Author

**Wiyan Barkah Elmansyah**
Fullstack Web Developer

---

## 🔥 Notes

Project ini dibuat sebagai bagian dari technical test untuk menunjukkan kemampuan dalam:

* Backend Development
* Business Logic Implementation
* Clean Code & Architecture
* Testing Strategy
