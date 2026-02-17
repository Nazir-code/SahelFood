import React from 'react';
import {
    IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
    IonButtons, IonMenuButton, IonGrid, IonRow, IonCol,
    IonCard, IonCardContent, IonIcon, IonCardTitle, IonCardSubtitle
} from '@ionic/react';
import { receiptOutline, cashOutline, todayOutline } from 'ionicons/icons';
import { useCountUp } from '../hooks/useCountUp';

const Dashboard: React.FC = () => {
    // Mock data - in a real app this would come from an API/Context
    const stats = {
        totalOrders: 1245,
        revenue: 12500000,
        todayOrders: 42
    };

    const animatedTotalOrders = useCountUp(stats.totalOrders);
    const animatedRevenue = useCountUp(stats.revenue);
    const animatedTodayOrders = useCountUp(stats.todayOrders);

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Tableau de Bord</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent fullscreen className="dashboard-content">
                <IonHeader collapse="condense">
                    <IonToolbar>
                        <IonTitle size="large">Tableau de Bord</IonTitle>
                    </IonToolbar>
                </IonHeader>

                <div className="dashboard-container">
                    <IonGrid>
                        <IonRow>
                            <IonCol size="12" sizeMd="4">
                                <IonCard className="stat-card">
                                    <IonCardContent className="stat-content">
                                        <div className="stat-icon-wrapper color-blue">
                                            <IonIcon icon={receiptOutline} />
                                        </div>
                                        <div className="stat-info">
                                            <IonCardSubtitle>Total Commandes</IonCardSubtitle>
                                            <IonCardTitle>{animatedTotalOrders.toLocaleString('fr-FR')}</IonCardTitle>
                                        </div>
                                    </IonCardContent>
                                </IonCard>
                            </IonCol>

                            <IonCol size="12" sizeMd="4">
                                <IonCard className="stat-card">
                                    <IonCardContent className="stat-content">
                                        <div className="stat-icon-wrapper color-green">
                                            <IonIcon icon={cashOutline} />
                                        </div>
                                        <div className="stat-info">
                                            <IonCardSubtitle>Chiffre d'Affaires</IonCardSubtitle>
                                            <IonCardTitle>{animatedRevenue.toLocaleString('fr-FR')} FCFA</IonCardTitle>
                                        </div>
                                    </IonCardContent>
                                </IonCard>
                            </IonCol>

                            <IonCol size="12" sizeMd="4">
                                <IonCard className="stat-card">
                                    <IonCardContent className="stat-content">
                                        <div className="stat-icon-wrapper color-orange">
                                            <IonIcon icon={todayOutline} />
                                        </div>
                                        <div className="stat-info">
                                            <IonCardSubtitle>Commandes Aujourd'hui</IonCardSubtitle>
                                            <IonCardTitle>{animatedTodayOrders}</IonCardTitle>
                                        </div>
                                    </IonCardContent>
                                </IonCard>
                            </IonCol>
                        </IonRow>
                    </IonGrid>

                    <div className="demo-notice">
                        <p>📊 Données de démonstration</p>
                    </div>
                </div>
            </IonContent>
        </IonPage>
    );
};

export default Dashboard;
