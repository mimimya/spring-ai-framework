package org.sparta.aistudy.chatbot.application;

import reactor.core.publisher.Flux;

public interface ChatbotService {
    String chat(String question);
}
