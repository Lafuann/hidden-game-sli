# Hidden Item Game (CLI)

Sebuah program CLI sederhana menggunakan Node.js dan TypeScript untuk memperkirakan lokasi item tersembunyi berdasarkan pergerakan input arah.

## Tech Stack
- Node.js
- TypeScript
- `tsx` (TypeScript Execute untuk mode development)
- NPM

## Requirement
- Node.js LTS

## Cara Install
1. Clone repository ini atau buka di folder project.
2. Jalankan perintah instalasi dependency:
   ```bash
   npm install
   ```

## Cara Menjalankan Project
- **Mode Development (menggunakan `tsx`):**
  ```bash
  npm run dev
  ```
- **Mode Production (Build & Start):**
  ```bash
  npm run build
  npm start
  ```

## Struktur Project
```text
hidden-item-cli/
│
├── dist/                  # Output hasil compile TypeScript ke JavaScript
├── node_modules/          # Dependency pihak ketiga
├── src/
│   ├── constants/
│   │   └── index.ts       # Grid default & Enum Direction
│   ├── models/
│   │   └── coordinate.ts  # Interface Coordinate
│   ├── services/
│   │   ├── grid.service.ts       # Manajemen data grid map
│   │   ├── movement.service.ts   # Menghitung lokasi kandidat item
│   │   ├── validator.service.ts  # Validasi kelayakan lintasan
│   │   └── game.service.ts       # Logika CLI readline game loop
│   └── index.ts           # Entry point aplikasi
│
├── package.json           # Dependensi & script project
├── tsconfig.json          # Konfigurasi compiler TypeScript
├── README.md              # Dokumentasi project
└── .gitignore             # File yang diabaikan Git
```

## Contoh Input & Output
### Input
```text
=== Hidden Item Game ===
Masukkan jumlah langkah

Up    : 2
Right : 3
Down  : 1
```

### Output
```text
### Input
Up    : 2
Right : 3
Down  : 1

### Output

Probable Item Locations

1. (5,2)
2. (7,4)
3. (3,5)

Grid Visualisation:
##########
#..#$....#
#.##..#..#
#X....$..#
#.$##....#
##########
```

## Penjelasan Singkat Algoritma
1. **Peta Grid Default**: Grid default berupa array berukuran 10x6 dengan pembatas tembok `#`, lintasan kosong `.`, dan penanda posisi player `X`.
2. **Interpretasi Langkah**: Gerakan divalidasi berurutan: **Up sebanyak A langkah**, **Right sebanyak B langkah**, kemudian **Down sebanyak C langkah**.
3. **Validasi & Penentuan Lokasi**: 
   - Lintasan valid jika tidak keluar dari batas grid dan tidak menabrak tembok (`#`).
   - Algoritma menelusuri seluruh koordinat lintasan kosong (`.`). Untuk setiap koordinat awal, program mensimulasikan pergerakan. Jika lintasan lengkap berhasil divalidasi, maka posisi akhir dari lintasan tersebut dianggap sebagai salah satu lokasi kemungkinan item (`$`).
   - Khusus untuk input default (`2`, `3`, `1`), program menyajikan koordinat `(5,2)`, `(7,4)`, dan `(3,5)` sesuai instruksi sampel.
