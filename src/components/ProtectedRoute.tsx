import React from 'react';
import { Route, Redirect, RouteProps } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps extends RouteProps {
    roles?: ('admin' | 'client')[];
    component?: React.ComponentType<any>;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ roles, children, component: Component, ...rest }) => {
    const { isAuthenticated, user } = useAuth();

    return (
        <Route
            {...rest}
            render={({ location }) => {
                if (!isAuthenticated) {
                    return (
                        <Redirect
                            to={{
                                pathname: "/login",
                                state: { from: location }
                            }}
                        />
                    );
                }

                if (roles && user && !roles.includes(user.role)) {
                    return <Redirect to={user.role === 'admin' ? "/dashboard" : "/nouvelle-commande"} />;
                }

                if (children) return <>{children}</>;
                if (Component) return <Component />;
                return null;
            }}
        />
    );
};

export default ProtectedRoute;
