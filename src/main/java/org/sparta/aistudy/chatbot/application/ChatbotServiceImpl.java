package org.sparta.aistudy.chatbot.application;

import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.stereotype.Service;
import reactor.core.publisher.Flux;

@Slf4j
@Service
public class ChatbotServiceImpl implements ChatbotService {

    private final ChatModel chatModel;

    public ChatbotServiceImpl(ChatModel chatModel) {
        this.chatModel = chatModel;
    }

    @Override
    public Flux<String> chat(String question) {
        return chatModel.stream(question);
    }
}
