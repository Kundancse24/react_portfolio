package com.example.contact;
import org.springframework.stereotype.Service;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

@Service
public class CsvService {
    private static final String FILE_PATH = "contacts.csv";

    public void writeToCsv(Contact contact) {
        try (FileWriter writer = new FileWriter(FILE_PATH, true)) {
            writer.append(contact.getFullname())
                  .append(',')
                  .append(contact.getEmail())
                  .append(',')
                  .append(contact.getMessage().replace(",", " ")) // Avoid breaking CSV
                  .append('\n');
        } catch (IOException e) {
            throw new RuntimeException("Failed to write to CSV", e);
        }
    }

    public List<Contact> readAll() {
        List<Contact> contacts = new ArrayList<>();
        try {
            Path path = Path.of(FILE_PATH);
            if (!Files.exists(path)) return contacts;
            List<String> lines = Files.readAllLines(path);
            for (String line : lines) {
                if (line == null || line.trim().isEmpty()) continue;
                String[] parts = line.split(",", 3);
                if (parts.length >= 3) {
                    Contact c = new Contact();
                    c.setFullname(parts[0]);
                    c.setEmail(parts[1]);
                    c.setMessage(parts[2]);
                    contacts.add(c);
                }
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to read CSV", e);
        }
        return contacts;
    }
}
