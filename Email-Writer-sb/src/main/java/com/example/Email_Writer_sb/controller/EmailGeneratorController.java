package com.example.Email_Writer_sb.controller;

import com.example.Email_Writer_sb.dto.EmailRequest;
import com.example.Email_Writer_sb.service.EmailGeneratorService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/email")
@AllArgsConstructor
@CrossOrigin(origins = "*")
public class EmailGeneratorController {

    private final EmailGeneratorService emailGeneratorService;

    @PostMapping("/generate")
    public ResponseEntity<String> generateEmail(@RequestBody EmailRequest emailRequest) {
        String response = emailGeneratorService.generateEmailReply(emailRequest);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/groom")
    public ResponseEntity<String> groomEmail(@RequestBody EmailRequest emailRequest) {
        String response = emailGeneratorService.groomText(emailRequest);
        return ResponseEntity.ok(response);
    }
}