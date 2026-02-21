import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet, IonSplitPane, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Dashboard from './pages/Dashboard';
import NouvelleCommande from './pages/NouvelleCommande';
import Profil from './pages/Profil';
import Historique from './pages/Historique';
import Login from './pages/Login';
import Register from './pages/Register';
import SideMenu from './components/SideMenu';
import { AuthProvider, useAuth } from './context/AuthContext';
import { MenuProvider } from './context/MenuContext';
import { OrderProvider } from './context/OrderContext';
import ProtectedRoute from './components/ProtectedRoute';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils that can be commented out */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/**
 * Ionic Dark Mode
 * -----------------------------------------------------
 * For more info, please see:
 * https://ionicframework.com/docs/theming/dark-mode
 */

/* import '@ionic/react/css/palettes/dark.always.css'; */
/* import '@ionic/react/css/palettes/dark.class.css'; */
import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
import './theme/variables.css';

setupIonicReact();

const AppRoutes: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <IonSplitPane contentId="main">
      <SideMenu />
      <IonRouterOutlet id="main">
        <Route path="/" exact={true}>
          <Redirect to={isAuthenticated ? "/home" : "/login"} />
        </Route>

        {/* Home - accessible to all authenticated users */}
        <ProtectedRoute path="/home" component={Home} roles={['admin', 'client']} exact={true} />

        {/* Public Route */}
        <Route path="/login" exact={true}>
          {isAuthenticated ? <Redirect to={user?.role === 'admin' ? "/dashboard" : "/nouvelle-commande"} /> : <Login />}
        </Route>

        <Route path="/register" component={Register} exact={true} />

        {/* Admin Routes */}
        <ProtectedRoute path="/dashboard" component={Dashboard} roles={['admin']} exact={true} />
        <ProtectedRoute path="/menu" component={Menu} roles={['admin']} exact={true} />
        <ProtectedRoute path="/historique" component={Historique} roles={['admin', 'client']} exact={true} />

        {/* Client & Shared Routes */}
        <ProtectedRoute path="/nouvelle-commande" component={NouvelleCommande} roles={['client']} exact={true} />
        <ProtectedRoute path="/profil" component={Profil} roles={['admin', 'client']} exact={true} />
      </IonRouterOutlet>
    </IonSplitPane>
  );
};

const App: React.FC = () => (
  <IonApp>
    <AuthProvider>
      <MenuProvider>
        <OrderProvider>
          <IonReactRouter>
            <AppRoutes />
          </IonReactRouter>
        </OrderProvider>
      </MenuProvider>
    </AuthProvider>
  </IonApp>
);

export default App;
