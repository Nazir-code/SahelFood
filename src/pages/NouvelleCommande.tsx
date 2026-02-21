import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
    IonContent, IonHeader, IonPage, IonTitle, IonToolbar,
    IonButtons, IonMenuButton, IonGrid, IonRow, IonCol,
    IonButton, IonIcon, IonFooter, IonBadge, useIonToast,
    IonChip, IonLabel, IonSearchbar, IonRefresher, IonRefresherContent
} from '@ionic/react';
import {
    addOutline,
    removeOutline,
    checkmarkCircle,
    cartOutline,
    chevronDownCircleOutline,
    searchOutline,
    closeCircleOutline,
    timeOutline
} from 'ionicons/icons';
import { useMenu } from '../context/MenuContext';
import { useOrders } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';
import { Dish } from '../models/Dish';
import { Order, OrderItem } from '../models/Order';
import PlatCard from '../components/PlatCard';
import { SkeletonList } from '../components/SkeletonDish';
import confetti from 'canvas-confetti';
import { useHistory } from 'react-router-dom';
import './NouvelleCommande.css';

const NouvelleCommande: React.FC = () => {
    const { dishes, isLoading: isMenuLoading } = useMenu();
    const { addOrder } = useOrders();
    const { user } = useAuth();
    const history = useHistory();
    const [isLoading, setIsLoading] = useState(true);
    const [cart, setCart] = useState<{ [key: string]: number }>({});
    const [selectedCategory, setSelectedCategory] = useState('tout');
    const [searchTerm, setSearchTerm] = useState('');
    const [presentToast] = useIonToast();

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const categories = useMemo(() => {
        const uniqueCategories = Array.from(new Set(dishes.map(d => d.category)));
        return ['tout', ...uniqueCategories];
    }, [dishes]);

    const handleRefresh = (event: CustomEvent) => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            event.detail.complete();
        }, 1200);
    };

    const totalItems = useMemo(() => {
        return Object.values(cart).reduce((acc, quantity) => acc + quantity, 0);
    }, [cart]);

    const filteredDishes = useMemo(() => {
        return dishes.filter(dish => {
            const matchesCategory = selectedCategory === 'tout' || dish.category === selectedCategory;
            const matchesSearch = dish.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                dish.description.toLowerCase().includes(searchTerm.toLowerCase());
            return matchesCategory && matchesSearch;
        });
    }, [dishes, selectedCategory, searchTerm]);

    const addToCart = (dishId: string) => {
        setCart(prev => ({
            ...prev,
            [dishId]: (prev[dishId] || 0) + 1
        }));
    };

    const removeFromCart = (dishId: string) => {
        setCart(prev => {
            const newQuantity = (prev[dishId] || 0) - 1;
            if (newQuantity <= 0) {
                const newCart = { ...prev };
                delete newCart[dishId];
                return newCart;
            }
            return { ...prev, [dishId]: newQuantity };
        });
    };

    const total = useMemo(() => {
        return Object.entries(cart).reduce((acc, [id, quantity]) => {
            const dish = dishes.find(d => d.id === id);
            return acc + (dish ? dish.price * (quantity as number) : 0);
        }, 0);
    }, [cart, dishes]);

    const handleValidateOrder = () => {
        if (!user) {
            presentToast({
                message: 'Veuillez vous connecter pour commander',
                duration: 2000,
                color: 'warning'
            });
            history.push('/login');
            return;
        }

        if (total === 0) {
            presentToast({
                message: 'Votre panier est vide',
                duration: 2000,
                color: 'warning'
            });
            return;
        }

        // Fire confetti!
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#C45D3E', '#5B7B3A', '#D4A54A']
        });

        // Save the order
        const orderItems: OrderItem[] = Object.entries(cart).map(([id, quantity]) => {
            const dish = dishes.find(d => d.id === id);
            return {
                dishId: id,
                name: dish?.name || 'Inconnu',
                quantity: quantity as number,
                price: dish?.price || 0
            };
        });

        const newOrder: Order = {
            id: `ORD-${Date.now()}`,
            userId: user.id,
            username: user.username,
            date: new Date().toISOString(),
            items: orderItems,
            total: total,
            status: 'en cours'
        };

        addOrder(newOrder);

        presentToast({
            message: 'Commande validée ! Veuillez procéder au paiement.',
            duration: 3000,
            color: 'success',
            icon: checkmarkCircle
        });
        setCart({});
        history.push('/historique');
    };

    const contentRef = useRef<HTMLIonContentElement>(null);

    const scrollToBottom = () => {
        contentRef.current?.scrollToBottom(500);
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Nouvelle Commande</IonTitle>
                    <IonButtons slot="end">
                        <IonButton onClick={() => history.push('/historique')}>
                            <IonIcon icon={timeOutline} slot="icon-only" />
                        </IonButton>
                        <div className="cart-badge-container">
                            <IonButton fill="clear" onClick={scrollToBottom}>
                                <IonIcon icon={cartOutline} slot="icon-only" />
                                {totalItems > 0 && (
                                    <IonBadge color="danger" className="cart-badge-point">{totalItems}</IonBadge>
                                )}
                            </IonButton>
                        </div>
                    </IonButtons>
                </IonToolbar>
            </IonHeader>

            <IonContent fullscreen ref={contentRef}>
                <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
                    <IonRefresherContent pullingIcon={chevronDownCircleOutline} refreshingSpinner="circles" />
                </IonRefresher>

                <div className="commande-header">
                    <IonSearchbar
                        placeholder="Rechercher un plat..."
                        value={searchTerm}
                        onIonInput={e => setSearchTerm(e.detail.value!)}
                        className="custom-search"
                        searchIcon={searchOutline}
                    />

                    <div className="category-scroll">
                        {categories.map(cat => (
                            <IonChip
                                key={cat}
                                className={selectedCategory === cat ? 'chip-active' : ''}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                <IonLabel>{cat.charAt(0).toUpperCase() + cat.slice(1)}</IonLabel>
                            </IonChip>
                        ))}
                    </div>
                </div>

                {isLoading || isMenuLoading ? (
                    <SkeletonList count={6} />
                ) : (
                    <>
                        <IonGrid>
                            <IonRow>
                                {filteredDishes.length > 0 ? (
                                    filteredDishes.map((dish) => (
                                        <IonCol size="12" sizeMd="6" sizeLg="4" key={dish.id}>
                                            <div className="dish-card-wrapper">
                                                <PlatCard dish={dish} />
                                                <div className="order-actions">
                                                    {cart[dish.id] ? (
                                                        <div className="quantity-selector">
                                                            <IonButton fill="clear" onClick={() => removeFromCart(dish.id)}>
                                                                <IonIcon icon={removeOutline} />
                                                            </IonButton>
                                                            <span>{cart[dish.id]}</span>
                                                            <IonButton fill="clear" onClick={() => addToCart(dish.id)}>
                                                                <IonIcon icon={addOutline} />
                                                            </IonButton>
                                                        </div>
                                                    ) : (
                                                        <IonButton fill="solid" className="add-btn" onClick={() => addToCart(dish.id)}>
                                                            Ajouter au panier
                                                        </IonButton>
                                                    )}
                                                </div>
                                            </div>
                                        </IonCol>
                                    ))
                                ) : (
                                    <div className="no-results">
                                        <IonIcon icon={closeCircleOutline} />
                                        <p>Aucun plat trouvé pour "{searchTerm}"</p>
                                    </div>
                                )}
                            </IonRow>
                        </IonGrid>
                    </>
                )}
            </IonContent>

            <IonFooter>
                <IonToolbar className="footer-toolbar">
                    <div className="total-container">
                        <div className="total-text">
                            <span className="total-label">Total</span>
                            <span className="total-amount">{total.toLocaleString('fr-FR')} FCFA</span>
                        </div>
                        <IonButton
                            expand="block"
                            color="primary"
                            className="validate-btn"
                            disabled={total === 0}
                            onClick={handleValidateOrder}
                        >
                            Valider la Commande
                        </IonButton>
                    </div>
                </IonToolbar>
            </IonFooter>
        </IonPage>
    );
};

export default NouvelleCommande;
