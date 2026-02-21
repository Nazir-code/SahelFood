import React, { useState } from 'react';
import {
    IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
    IonButtons, IonMenuButton, IonIcon, IonCard, IonCardContent,
    IonBadge, IonButton
} from '@ionic/react';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import {
    receiptOutline,
    calendarOutline,
    cashOutline,
    bagHandleOutline,
    cardOutline
} from 'ionicons/icons';
import PaymentModal from '../components/PaymentModal';
import { Order } from '../models/Order';
import './Historique.css';

const Historique: React.FC = () => {
    const { user } = useAuth();
    const { orders: allOrders, getUserOrders, isLoading } = useOrders();
    const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

    const isAdmin = user?.role === 'admin';
    const orders = user ? (isAdmin ? allOrders : getUserOrders(user.id)) : [];

    const handlePayClick = (order: Order) => {
        setSelectedOrder(order);
        setIsPaymentModalOpen(true);
    };

    const formatDate = (dateString: string) => {
        const options: Intl.DateTimeFormatOptions = {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateString).toLocaleDateString('fr-FR', options);
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>{isAdmin ? 'Toutes les Commandes' : 'Mon Historique'}</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen className="historique-content">
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">{isAdmin ? 'Commandes' : 'Mon Historique'}</IonTitle>
                    </IonToolbar>
                </IonHeader>

                {orders.length > 0 ? (
                    <div className="orders-list ion-padding">
                        {orders.map((order) => (
                            <IonCard key={order.id} className="order-card">
                                <IonCardContent>
                                    <div className="order-card-header">
                                        <div className="order-id-section">
                                            <IonIcon icon={bagHandleOutline} className="order-icon" />
                                            <div>
                                                <h3 className="order-id">
                                                    {order.id} {isAdmin && <span className="admin-order-user">({order.username})</span>}
                                                </h3>
                                                <p className="order-date">
                                                    <IonIcon icon={calendarOutline} /> {formatDate(order.date)}
                                                </p>
                                            </div>
                                        </div>
                                        <IonBadge color={order.status === 'payé' ? "success" : "primary"} className="order-status">
                                            {order.status.toUpperCase()}
                                        </IonBadge>
                                    </div>

                                    <div className="order-items-divider" />

                                    <div className="order-items-list">
                                        {order.items.map((item, idx) => (
                                            <div key={idx} className="order-item-row">
                                                <span className="item-qty">{item.quantity}x</span>
                                                <span className="item-name">{item.name}</span>
                                                <span className="item-price">{(item.price * item.quantity).toLocaleString()} F</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="order-card-footer">
                                        <div className="order-total-section">
                                            <IonIcon icon={cashOutline} />
                                            <span className="total-label">Total :</span>
                                            <span className="total-value">{order.total.toLocaleString()} FCFA</span>
                                        </div>

                                        {!isAdmin && order.status !== 'payé' && (
                                            <IonButton
                                                size="small"
                                                color="success"
                                                onClick={() => handlePayClick(order)}
                                                className="pay-now-btn"
                                            >
                                                <IonIcon icon={cardOutline} slot="start" />
                                                Payer
                                            </IonButton>
                                        )}
                                    </div>
                                </IonCardContent>
                            </IonCard>
                        ))}
                    </div>
                ) : (
                    <div className="empty-state">
                        <div className="empty-state-icon">
                            <IonIcon icon={receiptOutline} />
                        </div>
                        <h2 className="empty-state-title">
                            {isAdmin ? 'Aucune commande reçue' : 'Aucune commande'}
                        </h2>
                        <p className="empty-state-text">
                            {isAdmin
                                ? 'Les commandes de vos clients apparaîtront ici en temps réel.'
                                : "L'historique de vos commandes apparaîtra ici une fois que vous aurez passé votre première commande."
                            }
                        </p>
                    </div>
                )}

                <PaymentModal
                    isOpen={isPaymentModalOpen}
                    onClose={() => setIsPaymentModalOpen(false)}
                    order={selectedOrder}
                />
            </IonContent>
        </IonPage>
    );
};

export default Historique;
