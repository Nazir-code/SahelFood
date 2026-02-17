import React from 'react';
import {
    IonCard, IonCardTitle, IonCardSubtitle,
    IonButton, IonIcon, IonImg
} from '@ionic/react';
import { createOutline, trashOutline } from 'ionicons/icons';
import { Dish } from '../models/Dish';
import './PlatCard.css';

interface PlatCardProps {
    dish: Dish;
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
}

const PlatCard: React.FC<PlatCardProps> = ({ dish, onEdit, onDelete }) => {
    return (
        <IonCard className="plat-card">
            <div className="plat-card-layout">
                <div className="plat-card-image">
                    <IonImg src={dish.image} alt={dish.name} />
                </div>
                <div className="plat-card-info">
                    <div className="plat-info-content">
                        <IonCardSubtitle>{dish.category}</IonCardSubtitle>
                        <IonCardTitle className="plat-title">{dish.name}</IonCardTitle>
                        <p className="plat-price">{dish.price.toLocaleString('fr-FR')} FCFA</p>
                    </div>

                    <div className="plat-actions-right">
                        <IonButton
                            fill="clear"
                            onClick={(e) => {
                                e.stopPropagation();
                                onEdit?.(dish.id);
                            }}
                        >
                            <IonIcon icon={createOutline} slot="icon-only" />
                        </IonButton>
                        <IonButton
                            fill="clear"
                            color="danger"
                            onClick={(e) => {
                                e.stopPropagation();
                                onDelete?.(dish.id);
                            }}
                        >
                            <IonIcon icon={trashOutline} slot="icon-only" />
                        </IonButton>
                    </div>
                </div>
            </div>
        </IonCard>
    );
};

export default PlatCard;
