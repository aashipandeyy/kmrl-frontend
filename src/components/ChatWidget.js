import React from 'react';

const ChatWidget = () => {
    const handleChatClick = () => {
        alert("Live chat support will be available soon!");
    };

    return (
        <div className="chat-widget">
            <button className="chat-button" onClick={handleChatClick} aria-label="Open Chat">
                <i className="fas fa-comments"></i>
            </button>
        </div>
    );
};

export default ChatWidget;