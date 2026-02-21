import React from 'react';
import {
    IonContent,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonListHeader,
    IonMenu,
    IonMenuToggle,
    IonNote,
} from '@ionic/react';

import { useLocation, useHistory } from 'react-router-dom';
import {
    homeOutline,
    homeSharp,
    restaurantOutline,
    restaurantSharp,
    speedometerOutline,
    speedometerSharp,
    timeOutline,
    timeSharp,
    personOutline,
    personSharp,
    logOutOutline,
    logOutSharp,
    cartOutline,
    cartSharp
} from 'ionicons/icons';
import './SideMenu.css';
import { useAuth } from '../context/AuthContext';
import UserAvatar from './UserAvatar';

interface AppPage {
    url: string;
    iosIcon: string;
    mdIcon: string;
    title: string;
    roles?: ('admin' | 'client')[];
}

const appPages: AppPage[] = [
    {
        title: 'Accueil',
        url: '/home',
        iosIcon: homeOutline,
        mdIcon: homeSharp,
        roles: ['admin', 'client']
    },
    {
        title: 'Tableau de Bord',
        url: '/dashboard',
        iosIcon: speedometerOutline,
        mdIcon: speedometerSharp,
        roles: ['admin']
    },
    {
        title: 'Gestion du Menu',
        url: '/menu',
        iosIcon: restaurantOutline,
        mdIcon: restaurantSharp,
        roles: ['admin']
    },
    {
        title: 'Historique',
        url: '/historique',
        iosIcon: timeOutline,
        mdIcon: timeSharp,
        roles: ['admin']
    },
    {
        title: 'Nouvelle Commande',
        url: '/nouvelle-commande',
        iosIcon: cartOutline,
        mdIcon: cartSharp,
        roles: ['client']
    },
    {
        title: 'Profil',
        url: '/profil',
        iosIcon: personOutline,
        mdIcon: personSharp,
        roles: ['admin', 'client']
    }
];

const SideMenu: React.FC = () => {
    const location = useLocation();
    const history = useHistory();
    const { user, logout } = useAuth();

    const handleLogout = () => {
        logout();
        history.push('/login');
    };

    return (
        <IonMenu contentId="main" type="overlay">
            <IonContent>
                <div className="menu-header">
                    <div className="menu-header-content">
                        <UserAvatar username={user?.username} size="large" />
                        <div className="menu-user-info">
                            <h2 className="menu-username">{user?.username || 'Utilisateur'}</h2>
                            <p className="menu-user-role">{user?.role === 'admin' ? 'Administrateur' : 'Client'}</p>
                            {user?.role === 'client' && (
                                <div className="menu-balance-card">
                                    <span className="balance-label">Solde Sahel Wallet</span>
                                    <span className="balance-amount">{user.balance.toLocaleString()} FCFA</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <IonList id="inbox-list">
                    {appPages.filter(p => user && p.roles?.includes(user.role)).map((appPage, index) => {
                        return (
                            <IonMenuToggle key={index} autoHide={false}>
                                <IonItem
                                    className={location.pathname === appPage.url ? 'selected' : ''}
                                    routerLink={appPage.url}
                                    routerDirection="forward"
                                    lines="none"
                                    detail={false}
                                >
                                    <IonIcon aria-hidden="true" slot="start" ios={appPage.iosIcon} md={appPage.mdIcon} />
                                    <IonLabel>{appPage.title}</IonLabel>
                                </IonItem>
                            </IonMenuToggle>
                        );
                    })}

                    <div className="menu-divider"></div>

                    <IonMenuToggle autoHide={false}>
                        <IonItem lines="none" detail={false} button onClick={handleLogout} className="logout-item">
                            <IonIcon aria-hidden="true" slot="start" ios={logOutOutline} md={logOutSharp} />
                            <IonLabel>Déconnexion</IonLabel>
                        </IonItem>
                    </IonMenuToggle>
                </IonList>
            </IonContent>
        </IonMenu>
    );
};

export default SideMenu;
