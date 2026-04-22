package com.example.LibraryManagementService.controller;

import com.example.LibraryManagementService.entity.Transaction;
import com.example.LibraryManagementService.service.TransactionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/transactions")
@CrossOrigin(origins = "*")
public class TransactionController {
    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @GetMapping
    public List<Transaction> getAllTransactions() {
        return transactionService.getAllTransactions();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Transaction> getTransactionById(@PathVariable Long id) {
        return transactionService.getTransactionById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/issue")
    public ResponseEntity<Map<String, String>> issueBook(@RequestBody Map<String, Long> request) {
        Long bookId = request.get("bookId");
        Long userId = request.get("userId");
        if (bookId == null || userId == null) {
            return ResponseEntity.badRequest().body(Map.of("message", "bookId and userId are required"));
        }
        String result = transactionService.issueBook(bookId, userId);
        return ResponseEntity.ok(Map.of("message", result));
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<Map<String, String>> returnBook(@PathVariable Long id) {
        String result = transactionService.returnBook(id);
        return ResponseEntity.ok(Map.of("message", result));
    }

    @GetMapping("/overdue")
    public List<Transaction> getOverdueTransactions() {
        return transactionService.getOverdueTransactions();
    }
}