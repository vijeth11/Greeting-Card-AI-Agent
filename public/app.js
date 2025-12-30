// ==================== State Management ====================
let uploadedImage = null;
let sessionId = null;
let conversationHistory = [];

// ==================== DOM Elements ====================
const chatMessages = document.getElementById('chatMessages');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const uploadBtn = document.getElementById('uploadBtn');
const imageUpload = document.getElementById('imageUpload');
const uploadPreview = document.getElementById('uploadPreview');
const previewImage = document.getElementById('previewImage');
const removeUpload = document.getElementById('removeUpload');
const galleryGrid = document.getElementById('galleryGrid');
const imageModal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalCaption = document.getElementById('modalCaption');
const modalClose = document.getElementById('modalClose');

// ==================== Initialization ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    generateSessionId();
});

function generateSessionId() {
    sessionId = 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    console.log('Session ID:', sessionId);
}

// ==================== Event Listeners ====================
function initializeEventListeners() {
    // Send message on button click
    sendBtn.addEventListener('click', sendMessage);

    // Send message on Enter key
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });

    // Upload button click
    uploadBtn.addEventListener('click', () => {
        imageUpload.click();
    });

    // Image upload change
    imageUpload.addEventListener('change', handleImageUpload);

    // Remove upload
    removeUpload.addEventListener('click', clearUpload);

    // Modal close
    modalClose.addEventListener('click', closeModal);
    imageModal.addEventListener('click', (e) => {
        if (e.target === imageModal) {
            closeModal();
        }
    });
}

// ==================== Message Handling ====================
async function sendMessage() {
    const messageText = messageInput.value.trim();

    if (!messageText && !uploadedImage) {
        return;
    }

    // Display user message
    if (messageText) {
        addMessage('user', messageText, uploadedImage);
    }

    // Clear input
    messageInput.value = '';
    const currentImage = uploadedImage;
    clearUpload();

    // Show loading indicator
    const loadingId = addLoadingMessage();

    try {
        // Send to API
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                message: messageText,
                sessionId: sessionId,
                imagePath: currentImage,
                history: conversationHistory
            }),
        });

        if (!response.ok) {
            throw new Error(`Server error: ${response.status}`);
        }

        const data = await response.json();

        // Remove loading indicator
        removeMessage(loadingId);

        // Add agent response
        addMessage('agent', data.response, null, data.generatedImages);

        // Update conversation history
        conversationHistory = data.history || conversationHistory;

        // Add generated images to gallery
        if (data.generatedImages && data.generatedImages.length > 0) {
            data.generatedImages.forEach(imgPath => {
                addToGallery(imgPath, messageText);
            });
        }

    } catch (error) {
        console.error('Error:', error);
        removeMessage(loadingId);
        addMessage('agent', '❌ Oops! Something went wrong. Please make sure the server is running and try again.', null);
    }
}

function addMessage(role, text, uploadedImg = null, generatedImages = null) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${role}-message`;

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = role === 'user' ? '👤' : '🎅';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    const textDiv = document.createElement('div');
    textDiv.className = 'message-text';
    textDiv.innerHTML = formatMessageText(text);

    contentDiv.appendChild(textDiv);

    // Add uploaded image preview if exists
    if (uploadedImg) {
        const imgDiv = document.createElement('div');
        imgDiv.className = 'message-image';
        const img = document.createElement('img');
        img.src = uploadedImg;
        img.alt = 'Uploaded image';
        imgDiv.appendChild(img);
        contentDiv.appendChild(imgDiv);
    }

    // Add generated images if exists
    if (generatedImages && generatedImages.length > 0) {
        generatedImages.forEach(imgPath => {
            const imgDiv = document.createElement('div');
            imgDiv.className = 'message-image';
            const img = document.createElement('img');
            img.src = imgPath;
            img.alt = 'Generated image';
            img.onclick = () => openModal(imgPath, 'Generated Image');
            imgDiv.appendChild(img);
            contentDiv.appendChild(imgDiv);
        });
    }

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);

    chatMessages.appendChild(messageDiv);
    scrollToBottom();

    return messageDiv;
}

function addLoadingMessage() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message agent-message loading-message';
    messageDiv.id = 'loading-' + Date.now();

    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = '🎅';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    const textDiv = document.createElement('div');
    textDiv.className = 'message-text';

    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';

    textDiv.appendChild(typingDiv);
    contentDiv.appendChild(textDiv);
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);

    chatMessages.appendChild(messageDiv);
    scrollToBottom();

    return messageDiv.id;
}

function removeMessage(messageId) {
    const message = document.getElementById(messageId);
    if (message) {
        message.remove();
    }
}

function formatMessageText(text) {
    // Convert line breaks
    text = text.replace(/\n/g, '<br>');

    // Convert URLs to links
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    text = text.replace(urlRegex, '<a href="$1" target="_blank">$1</a>');

    return text;
}

function scrollToBottom() {
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ==================== Image Upload Handling ====================
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
        uploadedImage = e.target.result;
        previewImage.src = uploadedImage;
        uploadPreview.style.display = 'block';
    };
    reader.readAsDataURL(file);
}

function clearUpload() {
    uploadedImage = null;
    previewImage.src = '';
    uploadPreview.style.display = 'none';
    imageUpload.value = '';
}

// ==================== Gallery Management ====================
function addToGallery(imagePath, caption = '') {
    // Remove placeholder if it exists
    const placeholder = galleryGrid.querySelector('.gallery-placeholder');
    if (placeholder) {
        placeholder.remove();
    }

    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';

    const img = document.createElement('img');
    img.src = imagePath;
    img.alt = caption;
    img.onclick = () => openModal(imagePath, caption);

    const captionDiv = document.createElement('div');
    captionDiv.className = 'gallery-item-caption';
    captionDiv.textContent = caption || 'Generated Image';

    galleryItem.appendChild(img);
    galleryItem.appendChild(captionDiv);

    // Add to top of gallery
    galleryGrid.insertBefore(galleryItem, galleryGrid.firstChild);
}

// ==================== Modal Management ====================
function openModal(imagePath, caption) {
    imageModal.classList.add('show');
    modalImage.src = imagePath;
    modalCaption.textContent = caption;
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    imageModal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// ==================== Helper Functions ====================
function getImagePathFromResponse(responseText) {
    // Extract image path from response text
    const pathRegex = /(?:path|saved|generated):\s*([^\s]+\.(?:png|jpg|jpeg|gif))/i;
    const match = responseText.match(pathRegex);
    return match ? match[1] : null;
}
