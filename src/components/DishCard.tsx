import React from 'react';
import { IonCard, IonCardContent, IonCardHeader, IonCardSubtitle, IonCardTitle, IonImg, IonChip, IonLabel, IonBadge } from '@ionic/react';
import { Dish } from '../models/Dish';
import './DishCard.css';

interface DishCardProps {
    dish: Dish;
}

const DishCard: React.FC<DishCardProps> = ({ dish }) => {
    return (
        <IonCard className="dish-card">
            <div className="dish-image-container">
                <IonImg src={dish.image} alt={dish.name} />
                <IonBadge color={dish.isAvailable ? 'success' : 'medium'} className="availability-badge">
                    {dish.isAvailable ? 'Disponible' : 'Épuisé'}
                </IonBadge>
            </div>
            <IonCardHeader>
                <div className="dish-header-row">
                    <IonCardTitle>{dish.name}</IonCardTitle>
                    <IonLabel color="primary" className="price-tag">{dish.price.toLocaleString('fr-FR')} FCFA</IonLabel>
                </div>
                <IonCardSubtitle className="dish-category">
                    <IonChip outline color="secondary">
                        {dish.category}
                    </IonChip>
                    {dish.timeToPrepare &&
                        <span className="prep-time">~{dish.timeToPrepare} min</span>
                    }
                </IonCardSubtitle>
            </IonCardHeader>

            <IonCardContent>
                {dish.description}
            </IonCardContent>
        </IonCard>
    );
};

export default DishCard;
