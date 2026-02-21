import React, { useState } from 'react';
import {
    IonModal, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonButton, IonContent, IonList, IonItem, IonLabel,
    IonRadioGroup, IonRadio, IonIcon, IonInput, IonText,
    useIonToast, IonLoading
} from '@ionic/react';
import { walletOutline, cardOutline, checkmarkCircleOutline } from 'ionicons/icons';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { Order } from '../models/Order';
import './PaymentModal.css';

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    order: Order | null;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, order }) => {
    const { user, deductFromBalance } = useAuth();
    const { updateOrderStatus } = useOrders();
    const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'orange' | 'wave'>('wallet');
    const [isLoading, setIsLoading] = useState(false);
    const [presentToast] = useIonToast();

    if (!order) return null;

    const handlePayment = async () => {
        setIsLoading(true);

        // Simulate network delay for a "premium" feel
        await new Promise(resolve => setTimeout(resolve, 2000));

        let success = false;
        let errorMessage = '';

        if (paymentMethod === 'wallet') {
            if (deductFromBalance(order.total)) {
                success = true;
            } else {
                errorMessage = "Solde insuffisant dans votre compte Sahel Wallet. Veuillez recharger.";
            }
        } else {
            // Simulated Success for external providers for demo purposes
            // In a real app, this would redirect or open a USSD/App link
            success = true;
        }

        setIsLoading(false);

        if (success) {
            updateOrderStatus(order.id, 'payé');
            presentToast({
                message: 'Paiement effectué avec succès ! Votre commande est validée.',
                duration: 3000,
                color: 'success',
                icon: checkmarkCircleOutline,
                position: 'top'
            });
            onClose();
        } else if (errorMessage) {
            presentToast({
                message: errorMessage,
                duration: 4000,
                color: 'danger',
                position: 'top'
            });
        }
    };

    return (
        <IonModal isOpen={isOpen} onDidDismiss={onClose} className="payment-modal">
            <IonHeader className="ion-no-border">
                <IonToolbar>
                    <IonTitle>Finaliser le Paiement</IonTitle>
                    <IonButtons slot="end">
                        <IonButton color="medium" onClick={onClose}>Fermer</IonButton>
                    </IonButtons>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding payment-content">
                <div className="payment-hero">
                    <span className="hero-label">Total de la commande</span>
                    <h1 className="hero-amount">{order.total.toLocaleString()} FCFA</h1>
                    <div className="order-tag">ID: {order.id}</div>
                </div>

                <div className="payment-methods-grid">
                    <IonLabel className="grid-title">Moyen de paiement</IonLabel>
                    <IonRadioGroup value={paymentMethod} onIonChange={e => setPaymentMethod(e.detail.value)}>
                        <div className="methods-container">
                            <div className={`method-box ${paymentMethod === 'wallet' ? 'active' : ''}`} onClick={() => setPaymentMethod('wallet')}>
                                <div className="method-icon wallet">
                                    <IonIcon icon={walletOutline} />
                                </div>
                                <div className="method-info">
                                    <span className="method-name">Sahel Wallet</span>
                                    <span className="method-detail">{user?.balance.toLocaleString()} FCFA</span>
                                </div>
                                <IonRadio value="wallet" slot="end" className="hidden-radio" />
                            </div>

                            <div className={`method-box ${paymentMethod === 'orange' ? 'active' : ''}`} onClick={() => setPaymentMethod('orange')}>
                                <div className="method-icon orange">
                                    <span className="om-logo">OM</span>
                                </div>
                                <div className="method-info">
                                    <span className="method-name">Orange Money</span>
                                    <span className="method-detail">Simulé via USSD</span>
                                </div>
                                <IonRadio value="orange" slot="end" className="hidden-radio" />
                            </div>

                            <div className={`method-box ${paymentMethod === 'wave' ? 'active' : ''}`} onClick={() => setPaymentMethod('wave')}>
                                <div className="method-icon wave">
                                    <span className="wave-logo">W</span>
                                </div>
                                <div className="method-info">
                                    <span className="method-name">Wave</span>
                                    <span className="method-detail">Paiement via App</span>
                                </div>
                                <IonRadio value="wave" slot="end" className="hidden-radio" />
                            </div>
                        </div>
                    </IonRadioGroup>
                </div>

                <div className="payment-action-section">
                    <p className="security-note">
                        <IonIcon icon={checkmarkCircleOutline} color="success" />
                        Paiement sécurisé par SahelFood
                    </p>
                    <IonButton
                        expand="block"
                        className="main-pay-btn"
                        onClick={handlePayment}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            'Traitement en cours...'
                        ) : (
                            <>Confirmer le paiement</>
                        )}
                    </IonButton>
                </div>

                <IonLoading
                    isOpen={isLoading}
                    message="Authentification de la transaction..."
                    spinner="bubbles"
                    className="custom-loading"
                />
            </IonContent>
        </IonModal>
    );
};

export default PaymentModal;
