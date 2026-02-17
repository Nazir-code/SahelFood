import React from 'react';
import { IonCard, IonGrid, IonRow, IonCol, IonSkeletonText, IonThumbnail } from '@ionic/react';
import './SkeletonDish.css';

const SkeletonDish: React.FC = () => {
    return (
        <IonCol size="12" sizeMd="6" sizeLg="4">
            <IonCard className="order-card skeleton-card">
                <div className="order-card-content">
                    <div className="order-card-image skeleton-image-container">
                        <IonSkeletonText animated style={{ width: '100%', height: '100%' }} />
                    </div>
                    <div className="order-card-info">
                        <IonSkeletonText animated style={{ width: '70%', height: '18px' }} />
                        <IonSkeletonText animated style={{ width: '40%', height: '14px', marginTop: '8px' }} />
                    </div>
                    <div className="order-card-actions">
                        <IonSkeletonText animated style={{ width: '32px', height: '32px', borderRadius: '4px' }} />
                    </div>
                </div>
            </IonCard>
        </IonCol>
    );
};

export const SkeletonList: React.FC<{ count?: number }> = ({ count = 6 }) => {
    return (
        <IonGrid>
            <IonRow>
                {Array(count).fill(0).map((_, i) => (
                    <SkeletonDish key={i} />
                ))}
            </IonRow>
        </IonGrid>
    );
};

export default SkeletonDish;
