import React, { useState } from 'react';
import {
    IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
    IonItem, IonLabel, IonInput, IonButton, useIonToast, IonCard, IonCardContent, IonIcon
} from '@ionic/react';
import { restaurantOutline } from 'ionicons/icons';
import { useAuth } from '../context/AuthContext';
import { useHistory } from 'react-router-dom';
import './Login.css';

const Login: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const history = useHistory();
    const [presentToast] = useIonToast();

    const handleLogin = () => {
        const success = login(username, password);
        if (success) {
            if (username === 'admin') {
                history.push('/dashboard');
            } else {
                history.push('/nouvelle-commande');
            }
        } else {
            presentToast({
                message: 'Identifiants incorrects',
                duration: 2000,
                color: 'danger'
            });
        }
    };

    return (
        <IonPage>
            <IonContent fullscreen className="login-content">
                <div className="login-container">
                    {/* Branding */}
                    <div className="login-branding">
                        <div className="login-logo">
                            <IonIcon icon={restaurantOutline} />
                        </div>
                        <h1 className="login-app-name">Bienvenue sur SahelFood</h1>
                        <p className="login-tagline">La saveur du Sahel à votre table</p>
                    </div>

                    <IonCard className="login-card">
                        <IonCardContent>
                            <h2 className="login-title">Connexion</h2>
                            <IonItem className="login-item">
                                <IonInput
                                    label="Identifiant"
                                    labelPlacement="stacked"
                                    value={username}
                                    placeholder="admin ou client"
                                    onIonInput={e => setUsername(e.detail.value!)}
                                />
                            </IonItem>
                            <IonItem className="login-item">
                                <IonInput
                                    label="Mot de passe"
                                    labelPlacement="stacked"
                                    type="password"
                                    value={password}
                                    placeholder="1234"
                                    onIonInput={e => setPassword(e.detail.value!)}
                                />
                            </IonItem>
                            <IonButton expand="block" onClick={handleLogin} className="login-button">
                                Se connecter
                            </IonButton>
                            <div className="login-footer">
                                <p>Pas de compte ? <a onClick={() => history.push('/register')}>S'inscrire</a></p>
                            </div>
                        </IonCardContent>
                    </IonCard>
                </div>
            </IonContent>
        </IonPage>
    );
};

export default Login;
