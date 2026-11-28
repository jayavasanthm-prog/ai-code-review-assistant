package com.codereview.codereviewassistant;

import com.codereview.codereviewassistant.CodeReviewScan;
import com.codereview.codereviewassistant.ReviewModels.CodeReviewReport;
import com.codereview.codereviewassistant.ReviewModels.CodeReviewRequest;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "http://localhost:4200")
public class CodeReviewController {

    private final CodeReviewService service;

    public CodeReviewController(CodeReviewService service) {
        this.service = service;
    }

    @PostMapping("/analyze")
    public CodeReviewReport analyze(@RequestBody CodeReviewRequest request) throws Exception {
        return service.analyzeAndSave(request.language(), request.code());
    }

    @GetMapping("/history")
    public List<CodeReviewScan> history() {
        return service.getRecentScans();
    }
}