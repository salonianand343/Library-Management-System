package com.example.LibraryManagementService.controller;

import com.example.LibraryManagementService.service.BookService;
import com.example.LibraryManagementService.service.TransactionService;
import com.example.LibraryManagementService.service.UserService;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {
    private final BookService bookService;
    private final UserService userService;
    private final TransactionService transactionService;

    public DashboardController(BookService bookService, UserService userService, TransactionService transactionService) {
        this.bookService = bookService;
        this.userService = userService;
        this.transactionService = transactionService;
    }

    @GetMapping
    public Map<String, Long> getDashboardStats() {
        return Map.of(
            "totalBooks", bookService.getTotalBooks(),
            "totalUsers", userService.getTotalUsers(),
            "booksIssued", transactionService.getIssuedBooksCount(),
            "availableBooks", bookService.getAvailableBooks()
        );
    }
}