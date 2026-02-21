import React, { useState } from 'react';
import {
    IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
    IonItem, IonLabel, IonInput, IonButton, useIonToast, IonCard, IonCardContent, IonIcon, IonButtons, IonBackButton
} from '@ionic/react';
import { personAddOutline } from 'ionicons/icons';
import { useAuth } from '../context/AuthContext';
import { useHistory } from 'react-router-dom';
import './Login.css'; // Reusing Login styles for consistency

const Register: React.FC = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { register } = useAuth();
    const history = useHistory();
    const [presentToast] = useIonToast();

    const handleRegister = () => {
        if (!username || !password) {
            presentToast({
                message: 'Veuillez remplir tous les champs',
                duration: 2000,
                color: 'warning'
            });
            return;
        }

        if (password !== confirmPassword) {
            presentToast({
                message: 'Les mots de passe ne correspondent pas',
                duration: 2000,
                color: 'danger'
            });
            return;
        }

        const success = register(username, password);
        if (success) {
            presentToast({
                message: 'Compte créé avec succès ! Connectez-vous.',
                duration: 3000,
                color: 'success'
            });
            history.push('/login');
        } else {
            presentToast({
                message: "Ce nom d'utilisateur est déjà pris",
                duration: 2000,
                color: 'danger'
            });
        }
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonBackButton defaultHref="/login" />
                    </IonButtons>
                    <IonTitle>Inscription</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen className="login-content">
                <div className="login-container">
                    <div className="login-branding">
                        <div className="login-logo">
                            <IonIcon icon={personAddOutline} />
                        </div>
                        <h1 className="login-app-name">Rejoignez SahelFood</h1>
                        <p className="login-tagline">Créez votre compte unique pour commander</p>
                    </div>

                    <IonCard className="login-card">
                        <IonCardContent>
                            <h2 className="login-title">Nouveau Compte</h2>
                            <IonItem className="login-item">
                                <IonInput
                                    label="Nom d'utilisateur"
                                    labelPlacement="stacked"
                                    value={username}
                                    placeholder="Ex: Nazir"
                                    onIonInput={e => setUsername(e.detail.value!)}
                                />
                            </IonItem>
                            <IonItem className="login-item">
                                <IonInput
                                    label="Mot de passe"
                                    labelPlacement="stacked"
                                    type="password"
                                    value={password}
                                    onIonInput={e => setPassword(e.detail.value!)}
                                />
                            </IonItem>
                            <IonItem className="login-item">
                                <IonInput
                                    label="Confirmer le mot de passe"
                                    labelPlacement="stacked"
                                    type="password"
                                    value={confirmPassword}
                                    onIonInput={e => setConfirmPassword(e.detail.value!)}
                                />
                            </IonItem>
                            <IonButton expand="block" onClick={handleRegister} className="login-button">
                                S'inscrire
                            </IonButton>
                            <div className="login-footer">
                                <p>Déjà un compte ? <a onClick={() => history.push('/login')}>Se connecter</a></p>
                            </div>
                        </IonCardContent>
                    </IonCard>
                </div>
            </IonContent>
        </IonPage>
    );
};

export default Register;
