import React from 'react';
import './UserAvatar.css';

interface UserAvatarProps {
    username?: string;
    size?: 'small' | 'medium' | 'large';
    imageUrl?: string;
    onClick?: () => void;
}

const UserAvatar: React.FC<UserAvatarProps> = ({ username = 'User', size = 'medium', imageUrl, onClick }) => {
    const initials = username.charAt(0).toUpperCase();

    // Generate a consistent color based on the username
    const colors = ['#C45D3E', '#5B7B3A', '#D4A54A', '#8C8679', '#2D2A26'];
    const colorIndex = username.length % colors.length;
    const backgroundColor = colors[colorIndex];

    if (imageUrl) {
        return (
            <div className={`avatar-container ${size}`} onClick={onClick}>
                <img src={imageUrl} alt={username} className="avatar-image" />
            </div>
        );
    }

    return (
        <div
            className={`avatar-container ${size} initials-avatar`}
            style={{ backgroundColor }}
            onClick={onClick}
        >
            <span className="avatar-initials">{initials}</span>
        </div>
    );
};

export default UserAvatar;
