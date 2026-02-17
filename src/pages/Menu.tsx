import React, { useState } from 'react';
import {
    IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
    useIonAlert, IonButtons, IonMenuButton, IonBadge, IonButton,
    IonList, IonItem, IonItemSliding, IonItemOptions, IonItemOption,
    IonLabel, IonThumbnail, IonIcon, IonNote
} from '@ionic/react';
import { useMenu } from '../context/MenuContext';
import { Dish } from '../models/Dish';
import { createOutline, trashOutline, alertCircleOutline } from 'ionicons/icons';
import DishModal from '../components/DishModal';
import './Menu.css';

const Menu: React.FC = () => {
    const { dishes, addDish, updateDish, deleteDish } = useMenu();
    const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [presentAlert] = useIonAlert();

    const handleEdit = async (id: string, slidingItem?: HTMLIonItemSlidingElement) => {
        if (slidingItem) await slidingItem.close();
        const dish = dishes.find(d => d.id === id);
        if (dish) {
            setSelectedDish(dish);
            setIsModalOpen(true);
        }
    };

    const handleDelete = async (id: string, slidingItem?: HTMLIonItemSlidingElement) => {
        if (slidingItem) await slidingItem.close();
        presentAlert({
            header: 'Confirmer la suppression',
            subHeader: 'Action irréversible',
            message: 'Voulez-vous vraiment supprimer ce plat du menu ?',
            buttons: [
                { text: 'Annuler', role: 'cancel' },
                {
                    text: 'Supprimer',
                    role: 'destructive',
                    handler: () => {
                        deleteDish(id);
                    },
                },
            ],
        });
    };

    const handleSaveDish = (dishToSave: Dish) => {
        if (selectedDish) {
            updateDish(dishToSave);
        } else {
            addDish(dishToSave);
        }
        setIsModalOpen(false);
        setSelectedDish(null);
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Gestion du Menu</IonTitle>
                    <IonButtons slot="end">
                        <IonBadge color="primary" style={{ marginRight: '10px' }}>Admin</IonBadge>
                    </IonButtons>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen className="menu-admin-content">
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Gestion du Menu</IonTitle>
                    </IonToolbar>
                </IonHeader>

                <div className="admin-container">
                    <div className="admin-header-actions">
                        <IonButton expand="block" color="primary" onClick={() => { setSelectedDish(null); setIsModalOpen(true); }} className="add-dish-btn">
                            + Ajouter un Plat
                        </IonButton>
                        <div className="swipe-hint">
                            <IonIcon icon={alertCircleOutline} />
                            <IonNote>Cliquez pour modifier ou glissez pour supprimer</IonNote>
                        </div>
                    </div>

                    <IonList className="admin-dish-list">
                        {dishes.map((dish) => (
                            <IonItemSliding key={dish.id} id={`sliding-${dish.id}`}>
                                <IonItem
                                    lines="full"
                                    className="admin-dish-item"
                                    button
                                    onClick={() => handleEdit(dish.id)}
                                    detail={false}
                                >
                                    <IonThumbnail slot="start" className="admin-thumbnail">
                                        <img src={dish.image} alt={dish.name} />
                                    </IonThumbnail>
                                    <IonLabel>
                                        <div className="admin-item-header">
                                            <h2 className="admin-dish-name">{dish.name}</h2>
                                            <IonBadge color={dish.isAvailable ? "success" : "warning"} className="status-badge">
                                                {dish.isAvailable ? "En stock" : "Épuisé"}
                                            </IonBadge>
                                        </div>
                                        <p className="admin-dish-category">{dish.category}</p>
                                        <h3 className="admin-dish-price">{dish.price.toLocaleString('fr-FR')} FCFA</h3>
                                    </IonLabel>

                                    <div slot="end" className="admin-desktop-actions">
                                        <IonButton
                                            fill="clear"
                                            color="medium"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                const sliding = document.getElementById(`sliding-${dish.id}`) as any;
                                                handleEdit(dish.id, sliding);
                                            }}
                                        >
                                            <IonIcon icon={createOutline} slot="icon-only" />
                                        </IonButton>
                                        <IonButton
                                            fill="clear"
                                            color="danger"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                const sliding = document.getElementById(`sliding-${dish.id}`) as any;
                                                handleDelete(dish.id, sliding);
                                            }}
                                        >
                                            <IonIcon icon={trashOutline} slot="icon-only" />
                                        </IonButton>
                                    </div>
                                </IonItem>

                                <IonItemOptions side="end">
                                    <IonItemOption color="primary" onClick={(e) => {
                                        const sliding = (e.target as any).closest('ion-item-sliding');
                                        handleEdit(dish.id, sliding);
                                    }}>
                                        <IonIcon slot="icon-only" icon={createOutline} />
                                    </IonItemOption>
                                    <IonItemOption color="danger" expandable onClick={(e) => {
                                        const sliding = (e.target as any).closest('ion-item-sliding');
                                        handleDelete(dish.id, sliding);
                                    }}>
                                        <IonIcon slot="icon-only" icon={trashOutline} />
                                    </IonItemOption>
                                </IonItemOptions>
                            </IonItemSliding>
                        ))}
                    </IonList>
                </div>

                <DishModal
                    isOpen={isModalOpen}
                    onDismiss={() => setIsModalOpen(false)}
                    onSave={handleSaveDish}
                    initialDish={selectedDish}
                />
            </IonContent>
        </IonPage>
    );
};

export default Menu;
