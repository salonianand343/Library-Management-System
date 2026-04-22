package com.example.LibraryManagementService.service;

import com.example.LibraryManagementService.entity.Book;
import com.example.LibraryManagementService.repository.BookRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class BookService {
    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    public Optional<Book> getBookById(Long id) {
        return bookRepository.findById(id);
    }

    public Book saveBook(Book book) {
        if (book.getId() == null) {
            book.setAvailableQuantity(book.getQuantity());
        }
        return bookRepository.save(book);
    }

    public void deleteBook(Long id) {
        bookRepository.deleteById(id);
    }

    public List<Book> searchBooks(String query) {
        if (query == null || query.trim().isEmpty()) {
            return bookRepository.findAll();
        }
        return bookRepository.searchBooks(query.trim());
    }

    public boolean decreaseAvailableQuantity(Long bookId) {
        Optional<Book> bookOpt = bookRepository.findById(bookId);
        if (bookOpt.isPresent()) {
            Book book = bookOpt.get();
            if (book.getAvailableQuantity() > 0) {
                book.setAvailableQuantity(book.getAvailableQuantity() - 1);
                bookRepository.save(book);
                return true;
            }
        }
        return false;
    }

    public boolean increaseAvailableQuantity(Long bookId) {
        Optional<Book> bookOpt = bookRepository.findById(bookId);
        if (bookOpt.isPresent()) {
            Book book = bookOpt.get();
            if (book.getAvailableQuantity() < book.getQuantity()) {
                book.setAvailableQuantity(book.getAvailableQuantity() + 1);
                bookRepository.save(book);
                return true;
            }
        }
        return false;
    }

    public Long getTotalBooks() {
        return bookRepository.findAll().stream()
                .mapToLong(b -> b.getQuantity())
                .sum();
    }

    public Long getAvailableBooks() {
        return bookRepository.findAll().stream()
                .mapToLong(b -> b.getAvailableQuantity())
                .sum();
    }
}