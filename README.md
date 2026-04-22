# Library Management System

A simple library management system built with Spring Boot (backend) and HTML/CSS/JS (frontend).

## Features

### 1. Book Management
- **Add new books** with title, author, ISBN, category, and quantity
- **Update book details** - edit any book's information
- **Delete books** - remove books from the system
- **View all books** - display in a table format
- **Search books** - find by title, author, or category

### 2. User Management
- **Add library users** with name, email, and phone number
- **Update user details** - edit user information
- **View all users** - display in a table
- **Delete users** - remove users from the system

### 3. Issue / Return Books
- **Issue a book** to a user
- **Return a book** - process returned books
- **Prevent issuing** if:
  - Book is out of stock (no available copies)
  - User already has the same book issued
- **Due date tracking** - 7 days default loan period
- **Fine calculation** - Rs. 10 per day for overdue books

### 4. Availability Tracking
- Shows number of available copies
- Automatically decreases when book is issued
- Automatically increases when book is returned

### 5. Dashboard
- Total books count
- Total users count
- Books currently issued
- Available books count

### 6. Transaction History
- Full log of all transactions
- Shows who issued which book
- Tracks issue date and return date
- Highlights overdue transactions

## Technology Stack

- **Backend**: Spring Boot
- **Database**: MariaDB
- **Frontend**: Plain HTML, CSS, JavaScript

## Setup Instructions

### Prerequisites
- Java 25
- MariaDB (or MySQL)
- Gradle

### Database Setup
Create a MariaDB database named `library_db`:
```sql
CREATE DATABASE library_db;
```

Update `application.properties` with your database credentials:
```properties
spring.datasource.url=jdbc:mariadb://localhost:3306/library_db
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### Running the Application

```bash
# Build the project
./gradlew build

# Run the application
./gradlew bootRun
```

The application will start at `http://localhost:8080`

## API Endpoints

### Books
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/books` | List all books |
| GET | `/api/books/{id}` | Get book by ID |
| GET | `/api/books/search?query=` | Search books |
| POST | `/api/books` | Add new book |
| PUT | `/api/books/{id}` | Update book |
| DELETE | `/api/books/{id}` | Delete book |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |
| GET | `/api/users/{id}` | Get user by ID |
| POST | `/api/users` | Add new user |
| PUT | `/api/users/{id}` | Update user |
| DELETE | `/api/users/{id}` | Delete user |

### Transactions
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/transactions` | List all transactions |
| POST | `/api/transactions/issue` | Issue a book |
| POST | `/api/transactions/{id}/return` | Return a book |
| GET | `/api/transactions/overdue` | Get overdue transactions |

### Dashboard
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard` | Get dashboard statistics |

### Categories
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/categories` | List all categories |
| POST | `/api/categories` | Add new category |
| DELETE | `/api/categories/{id}` | Delete category |

## Usage Guide

### Accessing the Application
1. Open browser and go to `http://localhost:8080`
2. You will see the Dashboard page

### Managing Books
1. Click on "Books" in the navigation
2. Fill in the book details form (title, author, ISBN, category, quantity)
3. Click "Add Book" to save
4. Use the search bar to find books
5. Click "Edit" to modify or "Delete" to remove

### Managing Users
1. Click on "Users" in the navigation
2. Fill in user details (name, email, phone)
3. Click "Add User" to save
4. Click "Edit" to modify or "Delete" to remove

### Issuing Books
1. Click on "Transactions" in the navigation
2. Select a book from the "Issue Book" dropdown
3. Select a user from the dropdown
4. Click "Issue Book"

### Returning Books
1. Click on "Transactions" in the navigation
2. Find the issued book in "Return Book" dropdown or in the transaction history
3. Click "Return" button to process return
4. If overdue, fine will be calculated automatically

## Project Structure

```
src/main/
├── java/com/example/LibraryManagementService/
│   ├── entity/              # JPA entities
│   │   ├── Book.java
│   │   ├── User.java
│   │   ├── Category.java
│   │   └── Transaction.java
│   ├── repository/         # Data access layer
│   │   ├── BookRepository.java
│   │   ├── UserRepository.java
│   │   ├── CategoryRepository.java
│   │   └── TransactionRepository.java
│   ├── service/            # Business logic
│   │   ├── BookService.java
│   │   ├── UserService.java
│   │   ├── CategoryService.java
│   │   └── TransactionService.java
│   ├── controller/         # REST API controllers
│   │   ├── BookController.java
│   │   ├── UserController.java
│   │   ├── CategoryController.java
│   │   ├── TransactionController.java
│   │   └── DashboardController.java
│   └── config/
│       └── CorsConfig.java
└── resources/
    ├── application.properties
    └── static/             # Frontend files
        ├── index.html
        ├── books.html
        ├── users.html
        ├── transactions.html
        ├── css/
        │   └── style.css
        └── js/
            ├── api.js
            ├── dashboard.js
            ├── books.js
            ├── users.js
            └── transactions.js
```

## Notes

- Fine calculation (Rs. 10/day for overdue)
- Default loan period: 7 days