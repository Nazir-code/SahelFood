import React, { useState, useEffect, useRef } from 'react';
import {
    IonModal, IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonButton, IonItem, IonLabel, IonInput,
    IonTextarea, IonSelect, IonSelectOption, IonIcon, IonThumbnail
} from '@ionic/react';
import { Dish } from '../models/Dish';
import { cameraOutline, imageOutline, closeCircle } from 'ionicons/icons';
import './DishModal.css';

interface DishModalProps {
    isOpen: boolean;
    onDismiss: () => void;
    onSave: (dish: Dish) => void;
    initialDish: Dish | null;
}

const DishModal: React.FC<DishModalProps> = ({ isOpen, onDismiss, onSave, initialDish }) => {
    const [editedDish, setEditedDish] = useState<Partial<Dish>>({});
    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (initialDish) {
            setEditedDish({ ...initialDish });
        } else {
            setEditedDish({
                name: '',
                description: '',
                price: 0,
                category: 'plat',
                image: '',
                stock: 0,
                isAvailable: true
            });
        }
    }, [initialDish, isOpen]);

    const handleChange = (key: keyof Dish, value: any) => {
        setEditedDish(prev => ({ ...prev, [key]: value }));
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                handleChange('image', reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    const handleSave = () => {
        const dishToSave = {
            id: initialDish?.id || Date.now().toString(),
            name: '',
            description: '',
            category: 'plat',
            image: '',
            isAvailable: true,
            ...editedDish,
            price: Number(editedDish.price || 0),
            stock: Number(editedDish.stock || 0)
        } as Dish;
        onSave(dishToSave);
    };

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onDismiss} className="dish-modal">
            <IonHeader>
                <IonToolbar>
                    <IonTitle>{initialDish ? 'Modifier le plat' : 'Ajouter un plat'}</IonTitle>
                    <IonButtons slot="end">
                        <IonButton onClick={onDismiss}>Annuler</IonButton>
                        <IonButton strong={true} onClick={handleSave} color="primary">Enregistrer</IonButton>
                    </IonButtons>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                <div className="modal-image-section">
                    {editedDish.image ? (
                        <div className="image-preview-container">
                            <img src={editedDish.image} alt="Preview" className="modal-preview-img" />
                            <IonButton
                                fill="clear"
                                color="danger"
                                className="remove-img-btn"
                                onClick={() => handleChange('image', '')}
                            >
                                <IonIcon icon={closeCircle} slot="icon-only" />
                            </IonButton>
                        </div>
                    ) : (
                        <div className="image-upload-placeholder" onClick={triggerFileInput}>
                            <IonIcon icon={cameraOutline} className="upload-icon" />
                            <p>Ajouter une photo</p>
                        </div>
                    )}
                    <input
                        type="file"
                        ref={fileInputRef}
                        style={{ display: 'none' }}
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                    <IonButton fill="outline" size="small" expand="block" onClick={triggerFileInput} style={{ marginTop: '10px' }}>
                        <IonIcon icon={imageOutline} slot="start" />
                        Choisir un fichier
                    </IonButton>
                </div>

                <div className="modal-form-section">
                    <IonItem lines="full">
                        <IonInput
                            label="Nom du plat"
                            labelPlacement="floating"
                            value={editedDish.name}
                            onIonInput={e => handleChange('name', e.detail.value!)}
                            placeholder="Ex: Riz Gras"
                        />
                    </IonItem>
                    <IonItem lines="full">
                        <IonInput
                            label="Prix (FCFA)"
                            type="number"
                            labelPlacement="floating"
                            value={editedDish.price}
                            onIonInput={e => handleChange('price', e.detail.value!)}
                        />
                    </IonItem>
                    <IonItem lines="full">
                        <IonInput
                            label="Stock"
                            type="number"
                            labelPlacement="floating"
                            value={editedDish.stock}
                            onIonInput={e => handleChange('stock', e.detail.value!)}
                        />
                    </IonItem>
                    <IonItem lines="full">
                        <IonSelect
                            label="Catégorie"
                            labelPlacement="floating"
                            value={editedDish.category}
                            onIonChange={e => handleChange('category', e.detail.value)}
                        >
                            <IonSelectOption value="entrée">Entrée</IonSelectOption>
                            <IonSelectOption value="plat">Plat</IonSelectOption>
                            <IonSelectOption value="dessert">Dessert</IonSelectOption>
                            <IonSelectOption value="boisson">Boisson</IonSelectOption>
                        </IonSelect>
                    </IonItem>
                    <IonItem lines="full">
                        <IonTextarea
                            label="Description"
                            labelPlacement="floating"
                            rows={3}
                            value={editedDish.description}
                            onIonInput={e => handleChange('description', e.detail.value!)}
                        />
                    </IonItem>
                    <IonItem lines="full">
                        <IonInput
                            label="Ou URL de l'image"
                            labelPlacement="floating"
                            value={editedDish.image && !editedDish.image.startsWith('data:') ? editedDish.image : ''}
                            onIonInput={e => handleChange('image', e.detail.value!)}
                            placeholder="https://..."
                        />
                    </IonItem>
                </div>
            </IonContent>
        </IonModal>
    );
};


export default DishModal;
