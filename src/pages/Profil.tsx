import React, { useState } from 'react';
import {
    IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
    IonButtons, IonMenuButton, IonItem, IonLabel,
    IonInput, IonButton, IonList, useIonToast, IonIcon
} from '@ionic/react';
import { logOutOutline, saveOutline } from 'ionicons/icons';
import { useAuth } from '../context/AuthContext';
import { useHistory } from 'react-router-dom';
import UserAvatar from '../components/UserAvatar';
import './Profil.css';

const Profil: React.FC = () => {
    const { user, logout } = useAuth();
    const history = useHistory();
    const [name, setName] = useState(user?.username || 'Utilisateur');
    const [email, setEmail] = useState(user?.role === 'admin' ? 'admin@restaurant.com' : 'client@restaurant.com');
    const [password, setPassword] = useState('');
    const [presentToast] = useIonToast();

    const handleSave = () => {
        presentToast({
            message: 'Profil mis à jour avec succès',
            duration: 2000,
            color: 'success',
            icon: saveOutline
        });
    };

    const handleLogout = () => {
        logout();
        history.push('/login');
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Mon Profil</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen className="profile-content">
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Mon Profil</IonTitle>
                    </IonToolbar>
                </IonHeader>

                <div className="profile-container">
                    <div className="profile-header">
                        <div className="profile-avatar-wrapper">
                            <UserAvatar username={user?.username} size="large" />
                        </div>
                        <h2 className="profile-name">{name}</h2>
                        <p className="profile-email">{email}</p>
                    </div>

                    <div className="profile-form">
                        <IonList lines="full" className="profile-list">
                            <IonItem>
                                <IonInput
                                    label="Nom complet"
                                    labelPlacement="stacked"
                                    value={name}
                                    onIonInput={e => setName(e.detail.value!)}
                                />
                            </IonItem>
                            <IonItem>
                                <IonInput
                                    label="Adresse Email"
                                    labelPlacement="stacked"
                                    type="email"
                                    value={email}
                                    onIonInput={e => setEmail(e.detail.value!)}
                                />
                            </IonItem>
                            <IonItem>
                                <IonInput
                                    label="Mot de passe"
                                    labelPlacement="stacked"
                                    type="password"
                                    value={password}
                                    placeholder="••••••••"
                                    onIonInput={e => setPassword(e.detail.value!)}
                                />
                            </IonItem>
                        </IonList>

                        <div className="profile-actions">
                            <IonButton expand="block" color="primary" onClick={handleSave} className="action-button">
                                <IonIcon slot="start" icon={saveOutline} />
                                Enregistrer
                            </IonButton>

                            <IonButton expand="block" color="danger" fill="outline" onClick={handleLogout} className="action-button">
                                <IonIcon slot="start" icon={logOutOutline} />
                                Déconnexion
                            </IonButton>
                        </div>
                    </div>
                </div>
            </IonContent>
        </IonPage>
    );
};

export default Profil;
