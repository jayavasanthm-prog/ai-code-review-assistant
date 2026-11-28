package com.codereview.codereviewassistant;

import com.codereview.codereviewassistant.CodeReviewScan;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CodeReviewScanRepository extends JpaRepository<CodeReviewScan, Long> {
    List<CodeReviewScan> findTop20ByOrderByCreatedAtDesc();
}