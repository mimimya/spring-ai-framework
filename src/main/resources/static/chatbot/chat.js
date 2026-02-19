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

        // 2. 로딩 애니메이션 표시 및 스크롤 이동
        loadingIndicator.classList.remove('hidden');
        scrollToBottom();

        try {
            // 3. 백엔드 API 호출
            // Controller에 RequestMapping 설정이 없다면 '/'로 전송됩니다.
            // 만약 백엔드 주소가 다르다면 아래 fetch URL을 수정해주세요. (예: '/api/chat')
            const response = await fetch('/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                // @RequestBody String question에 매핑하기 위해 JSON.stringify 사용
                body: JSON.stringify(question)
            });

            if (!response.ok) {
                throw new Error('네트워크 응답에 문제가 있습니다.');
            }

            // produces = MediaType.TEXT_HTML_VALUE 이므로 text로 받음
            const answer = await response.text();

            // 4. 로딩 숨김 및 봇 메시지 UI 추가
            loadingIndicator.classList.add('hidden');
            appendMessage('bot', answer);

        } catch (error) {
            console.error('Error:', error);
            loadingIndicator.classList.add('hidden');
            appendMessage('bot', '서버와 통신하는 중 오류가 발생했습니다.');
        }
    }

    function appendMessage(sender, text) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', sender);

        const contentDiv = document.createElement('div');
        contentDiv.classList.add('message-content');
        contentDiv.textContent = text;

        messageDiv.appendChild(contentDiv);
        chatBox.appendChild(messageDiv);

        scrollToBottom();
    }

    // 부드러운 스크롤 적용 함수
    function scrollToBottom() {
        chatBox.scrollTo({
            top: chatBox.scrollHeight,
            behavior: 'smooth'
        });
    }
});