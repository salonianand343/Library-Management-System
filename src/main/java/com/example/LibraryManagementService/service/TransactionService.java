package com.example.LibraryManagementService.service;

import com.example.LibraryManagementService.entity.Transaction;
import com.example.LibraryManagementService.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class TransactionService {
    private final TransactionRepository transactionRepository;
    private final BookService bookService;
    private static final int DEFAULT_LOAN_DAYS = 7;
    private static final double FINE_PER_DAY = 10.0;

    public TransactionService(TransactionRepository transactionRepository, BookService bookService) {
        this.transactionRepository = transactionRepository;
        this.bookService = bookService;
    }

    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    public Optional<Transaction> getTransactionById(Long id) {
        return transactionRepository.findById(id);
    }

    public String issueBook(Long bookId, Long userId) {
        if (!bookService.decreaseAvailableQuantity(bookId)) {
            return "Book is out of stock";
        }

        Optional<Transaction> existing = transactionRepository.findActiveTransaction(bookId, userId);
        if (existing.isPresent()) {
            bookService.increaseAvailableQuantity(bookId);
            return "User already has this book issued";
        }

        LocalDate issueDate = LocalDate.now();
        LocalDate dueDate = issueDate.plusDays(DEFAULT_LOAN_DAYS);
        
        Transaction transaction = new Transaction();
        transaction.setBookId(bookId);
        transaction.setUserId(userId);
        transaction.setIssueDate(issueDate);
        transaction.setDueDate(dueDate);
        transaction.setStatus("ISSUED");
        
        transactionRepository.save(transaction);
        return "Book issued successfully";
    }

    public String returnBook(Long transactionId) {
        Optional<Transaction> transactionOpt = transactionRepository.findById(transactionId);
        if (transactionOpt.isEmpty()) {
            return "Transaction not found";
        }

        Transaction transaction = transactionOpt.get();
        if (!"ISSUED".equals(transaction.getStatus())) {
            return "Book already returned";
        }

        LocalDate returnDate = LocalDate.now();
        transaction.setReturnDate(returnDate);
        transaction.setStatus("RETURNED");

        if (returnDate.isAfter(transaction.getDueDate())) {
            long overdueDays = java.time.temporal.ChronoUnit.DAYS.between(transaction.getDueDate(), returnDate);
            double fine = overdueDays * FINE_PER_DAY;
            transaction.setFine(fine);
        }

        bookService.increaseAvailableQuantity(transaction.getBookId());
        transactionRepository.save(transaction);
        return "Book returned successfully";
    }

    public List<Transaction> getOverdueTransactions() {
        return transactionRepository.findOverdueTransactions(LocalDate.now());
    }

    public Long getIssuedBooksCount() {
        Long count = transactionRepository.countIssuedBooks();
        return count != null ? count : 0L;
    }
}