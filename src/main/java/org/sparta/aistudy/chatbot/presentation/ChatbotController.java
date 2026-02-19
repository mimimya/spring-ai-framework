package org.sparta.aistudy.chatbot.presentation;

import org.sparta.aistudy.chatbot.application.ChatbotService;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseBody;
import reactor.core.publisher.Flux;

import java.awt.*;

@Controller
public class ChatbotController {
    private final ChatbotService service;

    public ChatbotController(ChatbotService service) {
        this.service = service;
    }

    @GetMapping
    public String index() {
        return "chatbot/index";
    }

    @PostMapping(
            consumes = MediaType.APPLICATION_JSON_VALUE,
            produces = MediaType.APPLICATION_NDJSON_VALUE // New line delimited JSON
    )
    @ResponseBody
    public Flux<String> chat(@RequestBody String question) {
        return service.chat(question);
    }


}
