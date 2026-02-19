document.addEventListener('DOMContentLoaded', () => {
    const chatBox = document.getElementById('chat-box');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');
    const loadingIndicator = document.getElementById('loading-indicator');

    // 메시지 전송 이벤트
    sendBtn.addEventListener('click', sendMessage);
    userInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    async function sendMessage() {
        const question = userInput.value.trim();
        if (!question) return;

        // 1. 사용자 메시지 UI 추가
        appendMessage('user', question);
        userInput.value = '';

        // 2. 대기 애니메이션 표시 및 스크롤 이동
        loadingIndicator.classList.remove('hidden');
        scrollToBottom();

        try {
            // 3. 백엔드 API 호출 (Stream 요청)
            const response = await fetch('/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(question)
            });

            if (!response.ok) {
                throw new Error('네트워크 응답에 문제가 있습니다.');
            }

            // 4. 첫 응답 조각이 도착하기 시작하면 로딩 애니메이션 숨기기
            loadingIndicator.classList.add('hidden');

            // 5. 봇 메시지가 들어갈 빈 컨테이너 미리 생성
            const botMessageContent = appendMessage('bot', '');

            // 6. ReadableStream으로 데이터 청크(Chunk) 읽기
            const reader = response.body.getReader();
            const decoder = new TextDecoder('utf-8');

            while (true) {
                const { done, value } = await reader.read();

                if (done) {
                    break; // 스트림 종료
                }

                // 바이트 배열을 텍스트로 디코딩 (NDJSON 텍스트 조각)
                const chunk = decoder.decode(value, { stream: true });

                // 기존 컨테이너에 텍스트를 이어서 출력
                botMessageContent.textContent += chunk;
                scrollToBottom();
            }

        } catch (error) {
            console.error('Error:', error);
            loadingIndicator.classList.add('hidden');
            appendMessage('bot', '서버와 통신하는 중 오류가 발생했습니다.');
        }
    }

    // appendMessage 함수 수정: 생성된 텍스트 영역(contentDiv)을 반환하여 이후 내용을 추가할 수 있게 함
    function appendMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender);

        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        contentDiv.textContent = text;

        messageDiv.appendChild(contentDiv);
        chatBox.appendChild(messageDiv);

        scrollToBottom();

        return contentDiv; // 스트리밍 업데이트를 위해 요소 반환
    }

    // 부드러운 스크롤 적용 함수
    function scrollToBottom() {
        chatBox.scrollTo({
            top: chatBox.scrollHeight,
            behavior: 'smooth'
        });
    }
});