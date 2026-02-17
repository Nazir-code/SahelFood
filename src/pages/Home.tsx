import React from 'react';
import {
  IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
  IonButtons, IonMenuButton, IonCard, IonCardContent,
  IonIcon, IonGrid, IonRow, IonCol, IonRippleEffect
} from '@ionic/react';
import {
  restaurantOutline, speedometerOutline, cartOutline,
  timeOutline, personOutline, sparklesOutline
} from 'ionicons/icons';
import { useAuth } from '../context/AuthContext';
import { useHistory } from 'react-router-dom';
import './Home.css';

interface QuickAction {
  title: string;
  subtitle: string;
  icon: string;
  route: string;
  color: string;
}

const adminActions: QuickAction[] = [
  { title: 'Tableau de Bord', subtitle: 'Statistiques & revenus', icon: speedometerOutline, route: '/dashboard', color: '#C45D3E' },
  { title: 'Gestion du Menu', subtitle: 'Plats & catégories', icon: restaurantOutline, route: '/menu', color: '#5B7B3A' },
  { title: 'Historique', subtitle: 'Commandes passées', icon: timeOutline, route: '/historique', color: '#D4A54A' },
  { title: 'Mon Profil', subtitle: 'Paramètres du compte', icon: personOutline, route: '/profil', color: '#8C8679' },
];

const clientActions: QuickAction[] = [
  { title: 'Nouvelle Commande', subtitle: 'Passer une commande', icon: cartOutline, route: '/nouvelle-commande', color: '#C45D3E' },
  { title: 'Mon Profil', subtitle: 'Paramètres du compte', icon: personOutline, route: '/profil', color: '#5B7B3A' },
];

const Home: React.FC = () => {
  const { user } = useAuth();
  const history = useHistory();
  const actions = user?.role === 'admin' ? adminActions : clientActions;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Accueil</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">Accueil</IonTitle>
          </IonToolbar>
        </IonHeader>

        <div className="home-container">
          {/* Welcome Banner */}
          <div className="welcome-banner">
            <div className="welcome-icon">
              <IonIcon icon={sparklesOutline} />
            </div>
            <h1 className="welcome-title">
              {getGreeting()}, <span className="welcome-name">{user?.username || 'Utilisateur'}</span> !
            </h1>
            <p className="welcome-subtitle">
              {user?.role === 'admin'
                ? 'Gérez votre restaurant depuis votre tableau de bord.'
                : 'Découvrez notre menu et passez votre commande.'
              }
            </p>
          </div>

          {/* Quick Actions */}
          <h2 className="section-title">Accès rapide</h2>
          <IonGrid>
            <IonRow>
              {actions.map((action, index) => (
                <IonCol size="6" sizeMd="3" key={index}>
                  <div
                    className="action-card ion-activatable"
                    onClick={() => history.push(action.route)}
                  >
                    <div className="action-icon-wrapper" style={{ background: `${action.color}15`, color: action.color }}>
                      <IonIcon icon={action.icon} />
                    </div>
                    <h3 className="action-title">{action.title}</h3>
                    <p className="action-subtitle">{action.subtitle}</p>
                    <IonRippleEffect />
                  </div>
                </IonCol>
              ))}
            </IonRow>
          </IonGrid>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Home;
