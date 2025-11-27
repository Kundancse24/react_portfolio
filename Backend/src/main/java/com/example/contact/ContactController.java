package com.example.contact;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "http://localhost:5173")  // Allow React app
@RestController
@RequestMapping("/api/contacts")
public class ContactController {

    @Autowired
    private CsvService csvService;

    @PostMapping("/contact")
    public ResponseEntity<Map<String, String>> saveContact(@Valid @RequestBody Contact contact) {
        csvService.writeToCsv(contact);
        Map<String, String> resp = new HashMap<>();
        resp.put("status", "ok");
        resp.put("message", "Contact saved successfully!");
        return ResponseEntity.status(HttpStatus.CREATED).body(resp);
    }

    @GetMapping
    public ResponseEntity<List<Contact>> listContacts() {
        return ResponseEntity.ok(csvService.readAll());
    }
}

