# GhostBlog - React SSR + Ghost CMS

Nowoczesna aplikacja blogowa z React Server-Side Rendering i pełną integracją z Ghost CMS 6.0+. Obsługuje format Lexical i zapewnia kompletny system zarządzania postami (CRUD).

## ✨ Funkcjonalności

- ✅ **React 18 SSR** - Server-side rendering dla optymalnego SEO
- ✅ **Ghost CMS 6.0+** - Headless CMS z obsługą formatu Lexical
- ✅ **Pełny CRUD** - Tworzenie, edycja, wyświetlanie i usuwanie postów
- ✅ **React Helmet** - Zarządzanie meta tagami i SEO
- ✅ **Webpack 5** - Nowoczesny bundling client + server
- ✅ **Panel Admin** - Intuicyjny dashboard do zarządzania treścią
- ✅ **Responsive Design** - Optymalizacja na wszystkie urządzenia
- ✅ **Ghost Content API** - Pobieranie opublikowanych postów
- ✅ **Ghost Admin API** - Zarządzanie postami przez aplikację

## 🚀 Szybki start

### 1. Zainstaluj Ghost CMS

```bash
# Zainstaluj Ghost CLI globalnie
npm install ghost-cli@latest -g

# Stwórz folder i zainstaluj Ghost lokalnie
mkdir ghost-local && cd ghost-local
ghost install local

# Ghost będzie dostępny na: http://localhost:2368
```

### 2. Skonfiguruj API Keys

1. Otwórz http://localhost:2368/ghost w przeglądarce
2. Załóż konto administratora
3. Przejdź do **Settings → Integrations**
4. Kliknij **+ Add custom integration**
5. Nazwij integrację "GhostBlog" i zapisz
6. Skopiuj **Content API Key** (26 znaków) i **Admin API Key** (format JWT)

### 3. Uruchom aplikację

```bash
# Sklonuj repozytorium
git clone <repository-url>
cd GhostBlog

# Zainstaluj zależności
npm install

# Skonfiguruj zmienne środowiskowe
cp .env.example .env
# Edytuj .env i dodaj swoje klucze API

# Zbuduj aplikację
npm run build

# Uruchom w trybie produkcyjnym
npm start
```

### Struktura API Keys

- **Content API Key**: 26-znakowy klucz do odczytu postów (np. `d8231b93dfb9326baddd7cf6b6`)
- **Admin API Key**: JWT format do zarządzania postami (np. `68d7e5e1af862d85783f91f9:cb75...`)

## 📁 Struktura projektu

```
GhostBlog/
├── src/
│   ├── components/          # Komponenty współdzielone
│   │   ├── Layout.js       # Główny layout aplikacji
│   │   └── PostCard.js     # Karta pojedynczego postu
│   ├── pages/              # Komponenty stron
│   │   ├── Homepage.js     # Strona główna (CSR)
│   │   ├── HomepageSimple.js # Strona główna (SSR)
│   │   ├── BlogPost.js     # Pojedynczy post (CSR)
│   │   ├── BlogPostSimple.js # Pojedynczy post (SSR)
│   │   ├── Dashboard.js    # Panel administracyjny
│   │   ├── CreatePost.js   # Tworzenie postów (CSR)
│   │   ├── CreatePostSimple.js # Tworzenie postów (SSR)
│   │   ├── EditPost.js     # Edycja postów (CSR)
│   │   └── EditPostSimple.js # Edycja postów (SSR)
│   ├── services/
│   │   └── ghostService.js # Integracja z Ghost API
│   ├── styles/
│   │   └── layout.css      # Style globalne
│   ├── App.js              # Główny komponent aplikacji
│   ├── client.js           # Entry point klienta
│   └── server.js           # Server SSR + API endpoints
├── public/                 # Pliki statyczne
├── dist/                   # Pliki po zbudowaniu (generowane)
├── webpack.client.js       # Konfiguracja webpack dla klienta
├── webpack.server.js       # Konfiguracja webpack dla serwera
└── package.json           # Zależności i skrypty
```

## 🔧 Dostępne skrypty

```bash
# Budowanie aplikacji
npm run build              # Buduje zarówno klient jak i serwer
npm run build:client       # Buduje tylko klienta
npm run build:server       # Buduje tylko serwer

# Uruchamianie
npm start                  # Uruchamia w trybie produkcyjnym
npm run dev                # Uruchamia w trybie rozwojowym (watch mode)

# Inne
npm run clean              # Czyści folder dist
```

## � Endpointy API

### Content API (odczyt)
- `GET /api/posts` - Lista wszystkich postów
- `GET /api/posts/:slug` - Pojedynczy post po slug

### Admin API (zarządzanie)
- `POST /api/posts` - Tworzenie nowego postu
- `PUT /api/posts/:id` - Aktualizacja postu
- `DELETE /api/posts/:id` - Usuwanie postu

### Form endpoints (HTML forms)
- `POST /admin/create-post` - Tworzenie postu przez formularz
- `POST /admin/edit-post/:id` - Edycja postu przez formularz
- `POST /admin/delete-post/:id` - Usuwanie postu przez formularz

## 📱 Routing

- `/` - Strona główna z listą postów
- `/post/:slug` - Pojedynczy post
- `/admin` - Dashboard (lista postów do zarządzania)
- `/admin/create` - Formularz tworzenia nowego postu
- `/admin/edit/:id` - Formularz edycji istniejącego postu

## 🎨 Funkcjonalności UI

### Strona główna
- Wyświetlanie wszystkich postów w formie kart
- Podgląd tytułu, streszczenia i metadanych
- Przyciski do edycji/usuwania (dla adminów)
- Responsywny grid layout

### Pojedynczy post
- Pełna treść postu z formatowaniem HTML
- Wyświetlanie streszczenia i treści osobno
- Metadane: autor, data publikacji, czas czytania
- Obsługa obrazów reprezentatywnych
- Przyciski edycji dla adminów

### Panel administracyjny
- Lista wszystkich postów z opcjami zarządzania
- Formularz tworzenia nowych postów
- Formularz edycji istniejących postów
- Operacje CRUD przez API lub formularze HTML

## ⚡ Funkcjonalności techniczne

### SSR (Server-Side Rendering)
- Pełne renderowanie po stronie serwera dla SEO
- Hydracja po stronie klienta dla interaktywności
- StaticRouter dla SSR routing

### Ghost CMS Integration
- Obsługa Ghost 6.0+ z formatem Lexical
- Fallback do formatu Mobiledoc dla starszych postów
- Automatyczna konwersja HTML na format Lexical
- Obsługa custom_excerpt vs auto-generated excerpt

### SEO Optimization
- React Helmet dla meta tagów
- Canonical URLs
- Open Graph meta tags
- Structured data ready

## 🛠️ Rozwój

### Wymagania
- Node.js 16+
- npm 8+
- Ghost CMS 6.0+

### Uruchomienie w trybie deweloperskim

```bash
# Terminal 1: Uruchom Ghost CMS
cd ghost-local
ghost start

# Terminal 2: Uruchom aplikację w trybie dev
cd GhostBlog
npm run dev
```

### Debugowanie
- Logi serwera wyświetlają się w konsoli
- Błędy API są logowane z prefiksem "API Error"
- Błędy formularzy z prefiksem "FORM Error"

## 🐛 Troubleshooting

### Błąd połączenia z Ghost CMS
- Upewnij się że Ghost działa na http://localhost:2368
- Sprawdź czy klucze API są poprawne w pliku .env
- Sprawdź w Ghost admin czy integracja jest aktywna

### Post content nie wyświetla się
- Sprawdź czy używasz Ghost 6.0+ (obsługa Lexical)
- Upewnij się że Content API ma `formats: 'html'` włączone
- Sprawdź czy post ma zapisaną treść w odpowiednim formacie

### Błędy budowania
- Usuń `node_modules` i `dist`, potem `npm install`
- Sprawdź wersję Node.js (wymagana 16+)
- Sprawdź czy wszystkie zmienne środowiskowe są ustawione

## � Licencja

MIT License - możesz swobodnie używać i modyfikować ten projekt.

---

**Aplikacja stworzona z wykorzystaniem Ghost CMS, React 18 i nowoczesnych technologii web.**
2. **API Keys** muszą być poprawnie skonfigurowane w `.env`
3. **Content API** jest publiczny, **Admin API** wymaga autoryzacji
4. **Status postów**: draft (szkic) lub published (opublikowany)
5. **Featured posts** są wyróżnione na liście

## 🐛 Rozwiązywanie problemów

### Ghost API nie odpowiada
- Sprawdź czy Ghost jest uruchomiony na porcie 2368
- Zweryfikuj URL w zmiennej `GHOST_API_URL`

### Błędy autoryzacji Admin API
- Sprawdź poprawność `GHOST_ADMIN_API_KEY`
- Upewnij się że integracja jest aktywna w Ghost

### Problemy z buildowaniem
- Usuń `node_modules` i `dist`
- Uruchom `npm install` ponownie
- Sprawdź czy wszystkie dependencies są zainstalowane

## 📧 Kontakt

Jeśli masz pytania lub problemy, sprawdź dokumentację Ghost lub skontaktuj się z deweloperem.

---

**Powered by React SSR + Ghost CMS** 👻⚛️