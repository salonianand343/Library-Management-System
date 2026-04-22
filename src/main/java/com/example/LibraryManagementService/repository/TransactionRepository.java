package com.example.LibraryManagementService.repository;

import com.example.LibraryManagementService.entity.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByUserId(Long userId);
    List<Transaction> findByBookId(Long bookId);
    
    @Query("SELECT t FROM Transaction t WHERE t.bookId = :bookId AND t.userId = :userId AND t.status = 'ISSUED'")
    Optional<Transaction> findActiveTransaction(@Param("bookId") Long bookId, @Param("userId") Long userId);
    
    @Query("SELECT t FROM Transaction t WHERE t.status = 'ISSUED' AND t.dueDate < :date")
    List<Transaction> findOverdueTransactions(@Param("date") LocalDate date);
    
    @Query("SELECT COUNT(t) FROM Transaction t WHERE t.status = 'ISSUED'")
    Long countIssuedBooks();
}